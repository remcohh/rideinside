// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  strava:{
    oauthUrl: 'https://www.strava.com/oauth/authorize?client_id=4456&redirect_uri=http://localhost:8100/strava_auth&response_type=code&scope=read_all,profile:read_all,activity:read_all,activity:write',
    tokenUrl: 'https://www.strava.com/api/v3/oauth/token',
    uploadUrl: 'https://www.strava.com/api/v3/uploads',
    redirectUri: 'http://localhost:8100/strava_auth',
    clientId: '4456',
    clientSecret: 'f148ef280fb450832f95bfef9abbb26f5bce02cb'
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
