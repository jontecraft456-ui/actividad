import { JiosielId } from '../../domain/value-objects/jiosiel.id';
import { JiosielRepository } from '../../domain/ports/output/jiosiel.repository.port';
interface UseCase {
    execute(JiosielId:string): Promise<void>
}

export class DeleteJiosielUseCase implements UseCase {

    constructor(
        private readonly JiosielRepository:JiosielRepository
    ) { }

    async execute(jiosielId:string): Promise<void>{
        return this.JiosielRepository.delete(new JiosielId(jiosielId))
    }
}