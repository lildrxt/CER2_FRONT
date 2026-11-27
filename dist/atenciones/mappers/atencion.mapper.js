"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionMapper = void 0;
class AtencionMapper {
    static toBffDto(apiData) {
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
    static formatearNombre(nombre, apellido) {
        const inicial = nombre ? nombre.trim().charAt(0).toUpperCase() : '';
        return `${inicial}. ${apellido.trim()}`;
    }
    static calcularCopago(valorTotal, prevision) {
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
exports.AtencionMapper = AtencionMapper;
//# sourceMappingURL=atencion.mapper.js.map