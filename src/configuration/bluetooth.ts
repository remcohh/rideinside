const services = {
  fitnessMachine: '00001826-0000-1000-8000-00805f9b34fb',
  fec: '6e40fec1-b5a3-f393-e0a9-e50e24dcca9e',
  wahooFitnessMachine: 'a026ee0b-0a7d-4ab3-97fa-f1500f9feb8b',
  speedCadence: '00001816-0000-1000-8000-00805f9b34fb',
  deviceInformation:  '0000180a-0000-1000-8000-00805f9b34fb',
};

const filters = {
  filters: [
    {services: [services.fitnessMachine]},
    {services: [services.fec]},
    {services: [services.wahooFitnessMachine]},
    {services: [services.speedCadence]}
  ],
  optionalServices: [
    services.deviceInformation,
    services.fitnessMachine
  ]
};

export { services, filters };
