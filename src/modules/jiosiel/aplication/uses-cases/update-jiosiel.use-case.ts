import { UpdateJiosielRequest } from '../dtos/request/update.jiosiel-request';
import { JiosielRepository } from '../../domain/ports/output/jiosiel.repository.port';
import { PasswordHasherPort } from '../../../../common/domain/ports/output/password-hasher.port';
import { JiosielName } from '../../domain/value-objects/jiosiel.name';
import { JiosielPassword } from '../../domain/value-objects/jiosiel.password';
import { JiosielEmail } from '../../domain/value-objects/jiosiel.email';
import { JiosielCreateAt } from '../../domain/value-objects/jiosiel.create-at';
import { JiosielId } from '../../domain/value-objects/jiosiel.id';
import { UpdateJiosielCommand } from '../../domain/commands/update-jiosiel.command';

interface UseCase {
    execute(UpdateJiosielRequest: UpdateJiosielRequest): Promise<void>
}

export class UpdateJiosielUseCase implements UseCase {

    constructor(
        private readonly JiosielRepository: JiosielRepository,
    ) { }

    async execute(UpdateJiosielRequest: UpdateJiosielRequest): Promise<void> {
        const { id,name, password, email, createAt } = UpdateJiosielRequest

        const command = new UpdateJiosielCommand(
            new JiosielId(id),
            new JiosielName(name),
            new JiosielPassword(password),
            new JiosielEmail(email),
            new JiosielCreateAt(createAt),
        )
        return this.JiosielRepository.update(command)
    }
}
