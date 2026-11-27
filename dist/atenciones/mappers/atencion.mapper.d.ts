import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';
export declare class AtencionMapper {
    static toBffDto(apiData: AtencionApiDto): AtencionBffDto;
    private static formatearNombre;
    private static calcularCopago;
}
