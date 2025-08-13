    class Accounts {
        public id: number;
        public name: string;
        private password: string;
        public isLogin: boolean;
        public role: string;
        constructor(id: number, name: string, password: string, role: string) {
            this.id = id;
            this.name = name;
            this.password = password;
            this.isLogin = false;
            this.role = role;
        }   
        login(): void {
            this.isLogin = true;
            console.log(`${this.name} dang nhap vao tai khoan`);
            this.isLogin = false;
            // if (this.isLogin = true) {
            //     console.log(`${this.name} is already logged in.`);

        }
        logout(): void {
            this.isLogin = false;
            console.log(`${this.name} dang xuat khoi tai khoan`);
        }
    }
    class userAccc extends Accounts {
        status: string;
        constructor(id: number, name: string, password: string, status: string) {
            super(id, name, password, "user");
            this.status = status;
        }
        login(): void {
            if(this.status == "active") {
                super.login();
                console.log(`${this.name} la ten ng dung`);
            }
            else if (this.status == "banned") {
                console.log(`tai khoan da bi khoa`);
            }
        }
    }
    let userr = new userAccc(1, "dungdep trai djt con me phai nhat cai trai dat luon day", "123456", "active");
    userr.login(); 