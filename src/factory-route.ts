import { Router } from "express"
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { CustomerRoute } from "./modules/customer/infrastructure/adapters/input/routes/customer.route";
import { SupplierRoute } from "./modules/supplier/infrastructure/adapters/input/routes/supplier.route";
import { EmployeeRoute } from "./modules/employee/infrastructure/adapters/input/routes/employee.route";

export class FactoryRoute {
    constructor(
        private readonly userRoute: UserRoute,
        private readonly authRoute: AuthRoute,
        private readonly customerRoute: CustomerRoute,
        private readonly supplierRoute: SupplierRoute,
        private readonly employeeRoute: EmployeeRoute,
    ) { }

    get router() {
        const router = Router();

        router.use("/users", this.userRoute.router);
        router.use("/auth", this.authRoute.router);
        router.use("/customers", this.customerRoute.router);
        router.use("/suppliers", this.supplierRoute.router);
        router.use("/employees", this.employeeRoute.router);
        
        return router;
    }
}