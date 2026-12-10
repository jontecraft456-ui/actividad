import { JiosielId } from '../../value-objects/jiosiel.id';
import { JiosielEmail } from '../../value-objects/jiosiel.email';
import { CreateJiosielCommand } from '../../commands/create-jiosiel.command';
import { UpdateJiosielCommand } from '../../commands/update-jiosiel.command';
import { Jiosiel } from '../../value-objects/jiosiel';
import { PaginationDto } from '../../../../../common/dtos/pagination.dto';
export abstract class JiosielRepository{


abstract save(CreateJiosielCommand:CreateJiosielCommand): Promise<void>
abstract update(UpdateJiosielCommand:UpdateJiosielCommand): Promise<void>
abstract delete(JiosielId:JiosielId): Promise<void>
abstract findOneById(JiosielId:JiosielId): Promise<Jiosiel|null>
abstract findOneByEmail(JiosielEmail:JiosielEmail): Promise<Jiosiel|null>
abstract findAll(PaginationDto:PaginationDto): Promise <Jiosiel[]|null>
}