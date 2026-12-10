import { CreateCategoryCommand } from '../../commands/create-category.command';
import { UpdateCategoryCommand } from '../../commands/update-category.command';
import { Category } from '../../value-objects/category';
import { CategoryId } from '../../value-objects/category.id';
import { PaginationDto } from '../../../../../common/dtos/pagination.dto';
export abstract class CategoryRespositoryPort{
    abstract    save(CreateCategoryCommand:CreateCategoryCommand): Promise<void>
    abstract    update(UpdateCategoryCommand:UpdateCategoryCommand): Promise<void>
    abstract    findOneById(CategoryId:CategoryId): Promise<Category|null>
    abstract    findAll(PaginationDto:PaginationDto): Promise<Category[]|null>
    abstract    delete(CategoryId:CategoryId): Promise<void>
} 