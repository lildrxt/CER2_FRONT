import { AtencionesService } from './atenciones.service';
import { AtencionBffDto } from './dto/atencion-bff.dto';
export declare class AtencionesController {
    private readonly atencionesService;
    constructor(atencionesService: AtencionesService);
    findAll(): Promise<AtencionBffDto[]>;
    findOne(id: string): Promise<AtencionBffDto>;
}
