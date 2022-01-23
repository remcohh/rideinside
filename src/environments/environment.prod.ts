export const environment = {
  production: true,
  strava:{
    oauthUrl: 'https://www.strava.com/oauth/authorize?client_id=4456&redirect_uri=https://remcohh.github.io/rideinside/strava_auth&response_type=code&scope=read_all,profile:read_all,activity:read_all,activity:write',
    tokenUrl: 'https://www.strava.com/api/v3/oauth/token',
    uploadUrl: 'https://www.strava.com/api/v3/uploads',
    redirectUri: 'https://remcohh.github.io/rideinside/strava_auth',
    clientId: '4456',
    clientSecret: 'f148ef280fb450832f95bfef9abbb26f5bce02cb'
  }
};
