import { Request, Response } from "express";
import { PaginationDto } from "../../../../../../common/dtos/pagination.dto";
import { Handler } from "../../../../../../common/errors/handler.error";
import { CreateEmployeeRequest } from "../../../../application/dtos/requests/create-employee.request";
import { UpdateEmployeeRequest } from "../../../../application/dtos/requests/update-employee.request";
import { CreateEmployeeUseCase } from "../../../../application/uses-cases/create-employee.use-case";
import { DeleteEmployeeUseCase } from "../../../../application/uses-cases/delete-employee.use-case";
import { FindAllEmployeesUseCase } from "../../../../application/uses-cases/find-all-employees.use-case";
import { FindOneEmployeeByIdUseCase } from "../../../../application/uses-cases/find-one-employee-by-id.use-case";
import { UpdateEmployeeUseCase } from "../../../../application/uses-cases/update-employee.use-case";

export class EmployeeController {

    constructor(
        private readonly createEmployeeUseCase: CreateEmployeeUseCase,
        private readonly updateEmployeeUseCase: UpdateEmployeeUseCase,
        private readonly deleteEmployeeUseCase: DeleteEmployeeUseCase,
        private readonly findOneEmployeeByIdUseCase: FindOneEmployeeByIdUseCase,
        private readonly findAllEmployeesUseCase: FindAllEmployeesUseCase,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createEmployeeRequest] = CreateEmployeeRequest.validate(req.body);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.createEmployeeUseCase.execute(createEmployeeRequest!)
            .then((employee) => res.status(201).json(employee))
            .catch((err) => Handler.error(err, res));
    };

    update = (req: Request, res: Response) => {
        const [error, updateEmployeeRequest] = UpdateEmployeeRequest.validate(req.body);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.updateEmployeeUseCase.execute(updateEmployeeRequest!)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => Handler.error(err, res));
    };

    delete = (req: Request, res: Response) => {
        //* Use Case
        this.deleteEmployeeUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => Handler.error(err, res));
    };

    findOneById = (req: Request, res: Response) => {
        //* Use Case
        this.findOneEmployeeByIdUseCase.execute(req.params.id as string)
            .then((employee) => res.status(200).json(employee))
            .catch((err) => Handler.error(err, res));
    };

    findAllEmployees = (req: Request, res: Response) => {
        const [error, paginationDto] = PaginationDto.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.findAllEmployeesUseCase.execute(paginationDto!)
            .then((employees) => res.status(200).json(employees))
            .catch((err) => Handler.error(err, res));
    };
}
