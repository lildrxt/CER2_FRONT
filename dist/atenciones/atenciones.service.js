"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionesService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const atencion_mapper_1 = require("./mappers/atencion.mapper");
let AtencionesService = class AtencionesService {
    httpService;
    baseUrl = 'http://localhost:3001/api/atenciones';
    constructor(httpService) {
        this.httpService = httpService;
    }
    async obtenerTodas() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(this.baseUrl));
            return response.data.map((atencion) => atencion_mapper_1.AtencionMapper.toBffDto(atencion));
        }
        catch {
            throw new common_1.InternalServerErrorException('Error al obtener el listado de atenciones desde el servidor central');
        }
    }
    async obtenerPorId(id) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${this.baseUrl}/${id}`));
            return atencion_mapper_1.AtencionMapper.toBffDto(response.data);
        }
        catch (error) {
            const axiosError = error;
            if (axiosError.response?.status === 404) {
                throw new common_1.NotFoundException(`La atención médica con ID ${id} no fue encontrada`);
            }
            throw new common_1.InternalServerErrorException('Error de comunicación con el sistema hospitalario central');
        }
    }
};
exports.AtencionesService = AtencionesService;
exports.AtencionesService = AtencionesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], AtencionesService);
//# sourceMappingURL=atenciones.service.js.map