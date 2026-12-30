import _ from 'lodash';
import { getRandomVin, getVehicle, getVehicles } from '../';
import { vehicleBrands } from '../seeds';

describe('Vehicle Data', () => {
    test('return a random engine type', function() {
        const vin = getRandomVin();

        expect(vin.length).toEqual(17);
        expect(vin).not.toBeFalsy();
        expect(vin).toStrictEqual(expect.any(String));
    });

    test('return random vehicle when brand is not provided', function() {
        const vehicle = getVehicle({});
        const vehicleObject = vehicleBrands.find(brands => brands.brand === vehicle.brand);

        expect(vehicle).not.toBeFalsy();
        expect(vehicle).toBeInstanceOf(Object);
        expect(vehicle.brand).toStrictEqual(expect.any(String));
        expect(vehicleBrands).toContain(vehicleObject);
        expect(vehicle.model).toStrictEqual(expect.any(String));
        expect(vehicle.vin).toStrictEqual(expect.any(String));
        expect(vehicle.engine).toStrictEqual(expect.any(String));
        expect(vehicle.fuel).toStrictEqual(expect.any(Number));
    });

    test('return specified brand as a vehicle', function() {
        const vehicle = getVehicle({ brand: 'Honda' });
        const vehicleObject = vehicleBrands.find(brands => brands.brand === 'Honda');

        expect(vehicle).not.toBeFalsy();
        expect(vehicle).toBeInstanceOf(Object);
        expect(vehicle.brand).toStrictEqual('Honda');
        expect(vehicleObject?.models).toContain(vehicle.model);
        expect(vehicle.vin).toStrictEqual(expect.any(String));
        expect(vehicle.engine).toStrictEqual(expect.any(String));
        expect(vehicle.numberPlate).toStrictEqual(expect.any(String));
        expect(vehicle.fuel).toStrictEqual(expect.any(Number));
    });

    test('vehicle object returns six properties including an integer fuel percentage', function() {
        const vehicle = getVehicle({});
        const objectSize = _.size(vehicle);
        expect(objectSize).toEqual(6);
        expect(vehicle.numberPlate).toStrictEqual(expect.any(String));
        expect(Number.isInteger(vehicle.fuel)).toBe(true);
        expect(vehicle.fuel).toBeGreaterThanOrEqual(0);
        expect(vehicle.fuel).toBeLessThanOrEqual(100);
    });

    test.each([0, 100])('allows a fuel level of %i%%', function(boundary) {
        const random = _.random;
        const randomSpy = jest.spyOn(_, 'random').mockImplementation((...args) => {
            if (args[0] === 0 && args[1] === 100) {
                return boundary;
            }

            return random(...args);
        });

        try {
            expect(getVehicle().fuel).toBe(boundary);
            expect(randomSpy).toHaveBeenCalledWith(0, 100);
        } finally {
            randomSpy.mockRestore();
        }
    });
});

describe('Random vehicles', () => {
    test('returns array of 1 random vehicle', function() {
        const vehicles = getVehicles();

        expect(vehicles).toBeInstanceOf(Array);
        expect(vehicles).toHaveLength(1);
        expect(vehicles[0].fuel).toStrictEqual(expect.any(Number));
    });

    test('returns array of random vehicles if number is a float', function() {
        const vehicles = getVehicles({ quantity: 3.098 });

        expect(vehicles).toBeInstanceOf(Array);
        expect(vehicles).toHaveLength(3);
        for (const vehicle of vehicles) {
            expect(Number.isInteger(vehicle.fuel)).toBe(true);
            expect(vehicle.fuel).toBeGreaterThanOrEqual(0);
            expect(vehicle.fuel).toBeLessThanOrEqual(100);
        }
    });
});
