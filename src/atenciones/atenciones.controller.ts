import { Controller, Get, Param } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionBffDto } from './dto/atencion-bff.dto';

@Controller('bff/atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  @Get()
  async findAll(): Promise<AtencionBffDto[]> {
    return this.atencionesService.obtenerTodas();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AtencionBffDto> {
    return this.atencionesService.obtenerPorId(id);
  }
}