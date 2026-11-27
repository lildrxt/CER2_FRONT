import { HttpService } from '@nestjs/axios';
import { AtencionBffDto } from './dto/atencion-bff.dto';
export declare class AtencionesService {
    private readonly httpService;
    private readonly baseUrl;
    constructor(httpService: HttpService);
    obtenerTodas(): Promise<AtencionBffDto[]>;
    obtenerPorId(id: string): Promise<AtencionBffDto>;
}
