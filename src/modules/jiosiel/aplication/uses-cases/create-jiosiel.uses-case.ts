import { JiosielRepository } from '../../domain/ports/output/jiosiel.repository.port';
import { PasswordHasherPort } from '../../../../common/domain/ports/output/password-hasher.port';
import { CreateJiosielCommand } from '../../domain/commands/create-jiosiel.command';
import { JiosielName } from '../../domain/value-objects/jiosiel.name';
import { JiosielPassword } from '../../domain/value-objects/jiosiel.password';
import { JiosielEmail } from '../../domain/value-objects/jiosiel.email';
import { JiosielCreateAt } from '../../domain/value-objects/jiosiel.create-at';
import { CreateJiosielRequest } from '../dtos/request/create.jiosiel-request';

interface UseCase {
    execute(CreateJiosielRequest: CreateJiosielRequest): Promise<void>
}

export class CreateJiosielUseCase implements UseCase {

    constructor(
        private readonly JiosielRepository: JiosielRepository,
        private readonly passwordHasherPort: PasswordHasherPort,
    ) { }

    async execute(CreateJiosielRequest: CreateJiosielRequest): Promise<void> {
        const { name, password, email, createAt } = CreateJiosielRequest

        const passwordHash = await this.passwordHasherPort.hash(password)

        const command = new CreateJiosielCommand(
            new JiosielName(name),
            new JiosielPassword(password),
            new JiosielEmail(email),
            new JiosielCreateAt(createAt),
        )
        return this.JiosielRepository.save(command)
    }
}
