import { CategoryCreateAt } from '../value-objects/category.createAt';
import { CategoryId } from '../value-objects/category.id';
import { CategoryName } from '../value-objects/categoryname';
import { CategoryDescription } from '../value-objects/category.description';
export class UpdateCategoryCommand {
    constructor(
        public createAt: CategoryCreateAt,
        public id:CategoryId,
        public name: CategoryName,
        public description: CategoryDescription
    ) { }
}