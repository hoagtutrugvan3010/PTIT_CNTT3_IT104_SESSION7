var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Vehicle = /** @class */ (function () {
    function Vehicle(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    Vehicle.prototype.slowDown = function () {
        this.speed -= 10;
        console.log("".concat(this.name, ", ").concat(this.id, " slowed down to ").concat(this.speed, " km/h"));
    };
    Vehicle.prototype.speedUp = function () {
        this.speed += 10;
        console.log("".concat(this.name, ", ").concat(this.id, " sped up to ").concat(this.speed, " km/h"));
    };
    Vehicle.prototype.showSpeed = function () {
        console.log("".concat(this.name, ", ").concat(this.id, " is moving at ").concat(this.speed, " km/h"));
    };
    return Vehicle;
}());
var Bycicle = /** @class */ (function (_super) {
    __extends(Bycicle, _super);
    function Bycicle(name, speed, id, gear) {
        var _this = _super.call(this, name, speed, id) || this;
        _this.gear = gear;
        return _this;
    }
    Bycicle.prototype.slowDown = function () {
        this.speed -= 10;
        console.log("".concat(this.name, ", ").concat(this.id, " slowed down to ").concat(this.speed, " km/h"));
    };
    Bycicle.prototype.speedUp = function () {
        this.speed += 10;
        console.log("".concat(this.name, ", ").concat(this.id, " sped up to ").concat(this.speed, " km/h"));
    };
    Bycicle.prototype.showSpeed = function () {
        console.log("".concat(this.name, ", ").concat(this.id, " is moving at ").concat(this.speed, " km/h"));
    };
    Bycicle.prototype.showInfo = function () {
        _super.prototype.showSpeed.call(this);
        console.log("Gear: ".concat(this.gear));
    };
    return Bycicle;
}(Vehicle));
var bicycle = new Bycicle("Mountain Bike", 20, 1, 5);
bicycle.showInfo(); // Output: Mountain Bike, 1 is moving at 20 km
