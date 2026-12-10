import { CategoryId } from './category.id';
import { CategoryCreateAt } from './category.createAt';
import { CategoryDescription } from './category.description';
import { CategoryName } from './categoryname';
export class Category {
    public id: CategoryId
    public createAt: CategoryCreateAt
    public description: CategoryDescription
    public name: CategoryName
    constructor(
        id: CategoryId,
        name: CategoryName,
        description: CategoryDescription,
        createAt: CategoryCreateAt

    ) {
        this.createAt = createAt
        this.description = description
        this.name = name
        this.id = id
    }
    private mapToPrimitive() {
        return {
            id: this.id.value,
            name: this.name.value,
            createAt: this.createAt.value,
            description: this.description.value
        }
    }
}