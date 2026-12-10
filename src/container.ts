import { SignInUseCase } from "./auth/application/use-cases/sign-in.use-case";
import { SignUpUseCase } from "./auth/application/use-cases/sign-up.use-case";
import { AuthController } from "./auth/infrastructure/adapters/input/controllers/auth.controller";
import { AuthRoute } from "./auth/infrastructure/adapters/input/routes/auth.route";
import { MongoDB } from "./common/databases/mongodb/mongo-config";
import { BcryptPasswordHasherAdapter } from "./common/infrastructure/adapters/output/security/bcrypt-password-hasher.adapter";
import { JwtGenerateAdapter } from "./common/infrastructure/adapters/output/security/jwt-generate.adapter";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";
import { CreateUserUseCase } from "./user/application/uses-cases/create-user.use-case";
import { DeleteUserUseCase } from "./user/application/uses-cases/delete-user.use-case";
import { FindAllUsersUseCase } from "./user/application/uses-cases/find-all-users.use-case";
import { FindOneUserByEmailUseCase } from "./user/application/uses-cases/find-one-user-by-email.use-case";
import { FinOneUserByIdUseCase } from "./user/application/uses-cases/find-one-user-by-id.use-case";
import { UpdateUserUseCase } from "./user/application/uses-cases/update-user.use-case";
import { UserController } from "./user/infrastructure/adapters/input/controllers/user.controller";
import { UserRoute } from "./user/infrastructure/adapters/input/routes/user.route";
import { InMemoryUserRepository } from "./user/infrastructure/adapters/output/persistence/in-memory/in-memory-user.repository";
import { MongoUserRepository } from "./user/infrastructure/adapters/output/persistence/mongo/mongo-user.repository";
import { CreateCustomerUseCase } from "./modules/customer/application/uses-cases/create-customer.use-case";
import { DeleteCustomerUseCase } from "./modules/customer/application/uses-cases/delete-customer.use-case";
import { FindAllCustomersUseCase } from "./modules/customer/application/uses-cases/find-all-customers.use-case";
import { FindOneCustomerByIdUseCase } from "./modules/customer/application/uses-cases/find-one-customer-by-id.use-case";
import { UpdateCustomerUseCase } from "./modules/customer/application/uses-cases/update-customer.use-case";
import { CustomerController } from "./modules/customer/infrastructure/adapters/input/controllers/customer.controller";
import { CustomerRoute } from "./modules/customer/infrastructure/adapters/input/routes/customer.route";
import { InMemoryCustomerRepository } from "./modules/customer/infrastructure/adapters/output/persistence/in-memory/in-memory-customer.repository";
import { MongoCustomerRepository } from "./modules/customer/infrastructure/adapters/output/persistence/mongo/mongo-customer.repository";
import { CreateSupplierUseCase } from "./modules/supplier/application/uses-cases/create-supplier.use-case";
import { DeleteSupplierUseCase } from "./modules/supplier/application/uses-cases/delete-supplier.use-case";
import { FindAllSuppliersUseCase } from "./modules/supplier/application/uses-cases/find-all-suppliers.use-case";
import { FindOneSupplierByIdUseCase } from "./modules/supplier/application/uses-cases/find-one-supplier-by-id.use-case";
import { UpdateSupplierUseCase } from "./modules/supplier/application/uses-cases/update-supplier.use-case";
import { SupplierController } from "./modules/supplier/infrastructure/adapters/input/controllers/supplier.controller";
import { SupplierRoute } from "./modules/supplier/infrastructure/adapters/input/routes/supplier.route";
import { InMemorySupplierRepository } from "./modules/supplier/infrastructure/adapters/output/persistence/in-memory/in-memory-supplier.repository";
import { MongoSupplierRepository } from "./modules/supplier/infrastructure/adapters/output/persistence/mongo/mongo-supplier.repository";
import { CreateEmployeeUseCase } from "./modules/employee/application/uses-cases/create-employee.use-case";
import { DeleteEmployeeUseCase } from "./modules/employee/application/uses-cases/delete-employee.use-case";
import { FindAllEmployeesUseCase } from "./modules/employee/application/uses-cases/find-all-employees.use-case";
import { FindOneEmployeeByIdUseCase } from "./modules/employee/application/uses-cases/find-one-employee-by-id.use-case";
import { UpdateEmployeeUseCase } from "./modules/employee/application/uses-cases/update-employee.use-case";
import { EmployeeController } from "./modules/employee/infrastructure/adapters/input/controllers/employee.controller";
import { EmployeeRoute } from "./modules/employee/infrastructure/adapters/input/routes/employee.route";
import { InMemoryEmployeeRepository } from "./modules/employee/infrastructure/adapters/output/persistence/in-memory/in-memory-employee.repository";
import { MongoEmployeeRepository } from "./modules/employee/infrastructure/adapters/output/persistence/mongo/mongo-employee.repository";

const inMemoryUserRepository = new InMemoryUserRepository()
const mongoUserRepository = new MongoUserRepository()

const inMemoryCustomerRepository = new InMemoryCustomerRepository()
const mongoCustomerRepository = new MongoCustomerRepository()

const inMemorySupplierRepository = new InMemorySupplierRepository()
const mongoSupplierRepository = new MongoSupplierRepository()

const inMemoryEmployeeRepository = new InMemoryEmployeeRepository()
const mongoEmployeeRepository = new MongoEmployeeRepository()

const bcryptPasswordHasherAdapter = new BcryptPasswordHasherAdapter();
const jwtGenerateAdapter = new JwtGenerateAdapter();

//* Use Case (User)
const createUserUseCase = new CreateUserUseCase(mongoUserRepository, bcryptPasswordHasherAdapter);
const updateUserUseCase = new UpdateUserUseCase(mongoUserRepository);
const deleteUserUseCase = new DeleteUserUseCase(mongoUserRepository);
const findOneUserByIdUseCase = new FinOneUserByIdUseCase(mongoUserRepository);
const findOneUserByEmailUseCase = new FindOneUserByEmailUseCase(mongoUserRepository);
const findAllUsersUseCase = new FindAllUsersUseCase(mongoUserRepository);

//* Use Case (Auth)
const signInUseCase = new SignInUseCase(mongoUserRepository, bcryptPasswordHasherAdapter, jwtGenerateAdapter)
const signUpUseCase = new SignUpUseCase(mongoUserRepository, bcryptPasswordHasherAdapter)

//* Use Case (Customer)
const createCustomerUseCase = new CreateCustomerUseCase(mongoCustomerRepository);
const updateCustomerUseCase = new UpdateCustomerUseCase(mongoCustomerRepository);
const deleteCustomerUseCase = new DeleteCustomerUseCase(mongoCustomerRepository);
const findOneCustomerByIdUseCase = new FindOneCustomerByIdUseCase(mongoCustomerRepository);
const findAllCustomersUseCase = new FindAllCustomersUseCase(mongoCustomerRepository);

//* Use Case (Supplier)
const createSupplierUseCase = new CreateSupplierUseCase(mongoSupplierRepository);
const updateSupplierUseCase = new UpdateSupplierUseCase(mongoSupplierRepository);
const deleteSupplierUseCase = new DeleteSupplierUseCase(mongoSupplierRepository);
const findOneSupplierByIdUseCase = new FindOneSupplierByIdUseCase(mongoSupplierRepository);
const findAllSuppliersUseCase = new FindAllSuppliersUseCase(mongoSupplierRepository);

//* Use Case (Employee)
const createEmployeeUseCase = new CreateEmployeeUseCase(mongoEmployeeRepository);
const updateEmployeeUseCase = new UpdateEmployeeUseCase(mongoEmployeeRepository);
const deleteEmployeeUseCase = new DeleteEmployeeUseCase(mongoEmployeeRepository);
const findOneEmployeeByIdUseCase = new FindOneEmployeeByIdUseCase(mongoEmployeeRepository);
const findAllEmployeesUseCase = new FindAllEmployeesUseCase(mongoEmployeeRepository);


//* Controllers (User)
const userController = new UserController(
    createUserUseCase,
    updateUserUseCase,
    deleteUserUseCase,
    findOneUserByIdUseCase,
    findOneUserByEmailUseCase,
    findAllUsersUseCase,
)
//* Controllers (Auth)
const authController = new AuthController(
    signInUseCase,
    signUpUseCase
)

//* Controllers (Customer)
const customerController = new CustomerController(
    createCustomerUseCase,
    updateCustomerUseCase,
    deleteCustomerUseCase,
    findOneCustomerByIdUseCase,
    findAllCustomersUseCase,
)

//* Controllers (Supplier)
const supplierController = new SupplierController(
    createSupplierUseCase,
    updateSupplierUseCase,
    deleteSupplierUseCase,
    findOneSupplierByIdUseCase,
    findAllSuppliersUseCase,
)

//* Controllers (Employee)
const employeeController = new EmployeeController(
    createEmployeeUseCase,
    updateEmployeeUseCase,
    deleteEmployeeUseCase,
    findOneEmployeeByIdUseCase,
    findAllEmployeesUseCase,
)

//* Routes (User)
const userRoute = new UserRoute(userController);

//* Routes (Auth)
const authRoute = new AuthRoute(authController);

//* Routes (Customer)
const customerRoute = new CustomerRoute(customerController);

//* Routes (Supplier)
const supplierRoute = new SupplierRoute(supplierController);

//* Routes (Employee)
const employeeRoute = new EmployeeRoute(employeeController);

const factory = new FactoryRoute(userRoute, authRoute, customerRoute, supplierRoute, employeeRoute);

export const mongoDB = new MongoDB({
    uri: "mongodb://root:example@localhost:27017/",
    dbName: "hexagono"
});


export const server = new AppServer({ port: 3000, router: factory.router });




