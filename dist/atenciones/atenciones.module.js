"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionesModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const atenciones_controller_1 = require("./atenciones.controller");
const atenciones_service_1 = require("./atenciones.service");
let AtencionesModule = class AtencionesModule {
};
exports.AtencionesModule = AtencionesModule;
exports.AtencionesModule = AtencionesModule = __decorate([
    (0, common_1.Module)({
        imports: [axios_1.HttpModule],
        controllers: [atenciones_controller_1.AtencionesController],
        providers: [atenciones_service_1.AtencionesService],
    })
], AtencionesModule);
//# sourceMappingURL=atenciones.module.js.map