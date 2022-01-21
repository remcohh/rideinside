const convertHMS = (sec: number) => {
  const hours   = Math.floor(sec / 3600); // get hours
  const minutes = Math.floor((sec - (hours * 3600)) / 60); // get minutes
  const seconds = sec - (hours * 3600) - (minutes * 60); //  get seconds
  // add 0 if value < 10; Example: 2 => 02
  const hourStr =  hours < 10 ?  '0' + hours : hours.toString();
  const minuteStr =  minutes < 10 ?  '0' + minutes : minutes.toString();
  const secondStr =  seconds < 10 ?  '0' + seconds : seconds.toString();
  return hourStr+':'+minuteStr+':'+secondStr; // Return is HH : MM : SS
};

export { convertHMS };
