import { CategoryCreateAt } from '../value-objects/category.createAt';
import { CategoryName } from '../value-objects/categoryname';
import { CategoryDescription } from '../value-objects/category.description';
export class CreateCategoryCommand {
    constructor(
        public createAt: CategoryCreateAt,
        public name: CategoryName,
        public description: CategoryDescription
    ) { }
}