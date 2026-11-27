import { AtencionApiDto } from '../dto/atencion-api.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';

export class AtencionMapper {
  static toBffDto(apiData: AtencionApiDto): AtencionBffDto {
    return {
      id: apiData.id,
      paciente: this.formatearNombre(apiData.pacienteNombre, apiData.pacienteApellido),
      medico: this.formatearNombre(apiData.medicoNombre, apiData.medicoApellido),
      especialidad: apiData.especialidad.toLowerCase(),
      fechaHora: apiData.fechaHora,
      prevision: apiData.prevision,
      valorCopago: this.calcularCopago(apiData.valorConsulta, apiData.prevision),
      estado: apiData.estado,
    };
  }

  private static formatearNombre(nombre: string, apellido: string): string {
    const inicial = nombre ? nombre.trim().charAt(0).toUpperCase() : '';
    return `${inicial}. ${apellido.trim()}`;
  }

  private static calcularCopago(valorTotal: number, prevision: string): number {
    switch (prevision.toUpperCase()) {
      case 'FONASA':
        return Math.round(valorTotal * 0.2);
      case 'ISAPRE':
        return Math.round(valorTotal * 0.3);
      case 'PARTICULAR':
      default:
        return valorTotal;
    }
  }
}