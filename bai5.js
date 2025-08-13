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
var Account = /** @class */ (function () {
    function Account(id, name, password, role) {
        this.id = id;
        this.name = name;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    Account.prototype.login = function () {
        this.isLogin = true;
        console.log("".concat(this.name, " dang nhap vao tai khoan"));
        this.isLogin = false;
        // if (this.isLogin = true) {
        //     console.log(`${this.name} is already logged in.`);
    };
    Account.prototype.logout = function () {
        this.isLogin = false;
        console.log("".concat(this.name, " dang xuat khoi tai khoan"));
    };
    return Account;
}());
var userAcc = /** @class */ (function (_super) {
    __extends(userAcc, _super);
    function userAcc(id, name, password, status) {
        var _this = _super.call(this, id, name, password, "user") || this;
        _this.status = status;
        return _this;
    }
    userAcc.prototype.login = function () {
        if (this.status == "active") {
            _super.prototype.login.call(this);
            console.log("".concat(this.name, " la ten ng dung"));
        }
        else if (this.status == "banned") {
            console.log("tai khoan da bi khoa");
        }
    };
    return userAcc;
}(Account));
var user = new userAcc(1, "dungdep trai djt con me phai nhat cai trai dat luon day", "123456", "active");
user.login();
