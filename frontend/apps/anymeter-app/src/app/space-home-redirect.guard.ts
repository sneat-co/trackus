import { inject } from '@angular/core';
import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { SneatUserService } from '@sneat/auth-core';
import { currentSpacePath, SpaceTypeFamily } from '@sneat/core';
import { filter, firstValueFrom } from 'rxjs';

/**
 * Sends a signed-in user from the space-less app home straight to a space-scoped
 * page, so the app never shows a spaces-list just to get the user into a space:
 *
 *   1. If a space is already active (remembered in local storage) -> that
 *      space's `<page>`: /space/{type}/{id}/<page>.
 *   2. Otherwise wait for the signed-in user's record and redirect to their
 *      FAMILY space's `<page>`: /space/family/{id}/<page>.
 *   3. If the user has no family space yet -> allow the guarded route to render
 *      its fallback (the spaces list, where they can create/pick a space).
 *
 * Runs AFTER the auth guard, so the user is already authenticated here.
 *
 * This is a local port of `@sneat/space-services`' `spaceHomeRedirectGuard`
 * (which assetus-app uses): trackus is pinned to @sneat 0.13.0, whose
 * space-services does not yet export it. Drop this file and import the shared
 * guard once trackus upgrades to a version that ships it (>= 0.18.0).
 *
 * @param page bare space-scoped segment to land on (no leading slash), e.g.
 *   `'trackers'` — appended after the resolved space path.
 */
export function spaceHomeRedirectGuard(page: string): CanActivateFn {
  return async (): Promise<boolean | UrlTree> => {
    const router = inject(Router);
    const userService = inject(SneatUserService);

    // 1. Fast path: an active space is remembered (currentSpacePath() yields
    //    `/space/{type}/{id}`, so just append the page segment).
    const activePath = currentSpacePath();
    if (activePath) {
      return router.parseUrl(`${activePath}/${page}`);
    }

    // 2. Await the user record (loads asynchronously from Firestore after auth),
    //    then redirect to the family space.
    const state = await firstValueFrom(
      userService.userState.pipe(
        filter((s) => s.status !== 'authenticating' && s.record !== undefined),
      ),
    );
    const spaces = state.record?.spaces ?? {};
    const family = Object.entries(spaces).find(
      ([, brief]) => brief.type === SpaceTypeFamily,
    );
    if (family) {
      return router.parseUrl(`/space/${SpaceTypeFamily}/${family[0]}/${page}`);
    }

    // 3. No active space and no family space — render the fallback.
    return true;
  };
}
