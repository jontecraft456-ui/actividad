import { Request, Response } from "express";
import { PaginationDto } from "../../../../../../common/dtos/pagination.dto";
import { Handler } from "../../../../../../common/errors/handler.error";
import { CreateSupplierRequest } from "../../../../application/dtos/requests/create-supplier.request";
import { UpdateSupplierRequest } from "../../../../application/dtos/requests/update-supplier.request";
import { CreateSupplierUseCase } from "../../../../application/uses-cases/create-supplier.use-case";
import { DeleteSupplierUseCase } from "../../../../application/uses-cases/delete-supplier.use-case";
import { FindAllSuppliersUseCase } from "../../../../application/uses-cases/find-all-suppliers.use-case";
import { FindOneSupplierByIdUseCase } from "../../../../application/uses-cases/find-one-supplier-by-id.use-case";
import { UpdateSupplierUseCase } from "../../../../application/uses-cases/update-supplier.use-case";

export class SupplierController {

    constructor(
        private readonly createSupplierUseCase: CreateSupplierUseCase,
        private readonly updateSupplierUseCase: UpdateSupplierUseCase,
        private readonly deleteSupplierUseCase: DeleteSupplierUseCase,
        private readonly findOneSupplierByIdUseCase: FindOneSupplierByIdUseCase,
        private readonly findAllSuppliersUseCase: FindAllSuppliersUseCase,
    ) { }

    create = (req: Request, res: Response) => {
        const [error, createSupplierRequest] = CreateSupplierRequest.validate(req.body);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.createSupplierUseCase.execute(createSupplierRequest!)
            .then((supplier) => res.status(201).json(supplier))
            .catch((err) => Handler.error(err, res));
    };

    update = (req: Request, res: Response) => {
        const [error, updateSupplierRequest] = UpdateSupplierRequest.validate(req.body);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.updateSupplierUseCase.execute(updateSupplierRequest!)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => Handler.error(err, res));
    };

    delete = (req: Request, res: Response) => {
        //* Use Case
        this.deleteSupplierUseCase.execute(req.params.id as string)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => Handler.error(err, res));
    };

    findOneById = (req: Request, res: Response) => {
        //* Use Case
        this.findOneSupplierByIdUseCase.execute(req.params.id as string)
            .then((supplier) => res.status(200).json(supplier))
            .catch((err) => Handler.error(err, res));
    };

    findAllSuppliers = (req: Request, res: Response) => {
        const [error, paginationDto] = PaginationDto.validate(req.query);
        if (error) {
            res.status(400).json({ error, status: 400 });
            return;
        }

        //* Use Case
        this.findAllSuppliersUseCase.execute(paginationDto!)
            .then((suppliers) => res.status(200).json(suppliers))
            .catch((err) => Handler.error(err, res));
    };
}
