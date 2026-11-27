import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { AtencionApiDto } from './dto/atencion-api.dto';
import { AtencionBffDto } from './dto/atencion-bff.dto';
import { AtencionMapper } from './mappers/atencion.mapper';

@Injectable()
export class AtencionesService {
  private readonly baseUrl = 'http://localhost:3001/api/atenciones';

  constructor(private readonly httpService: HttpService) {}

  async obtenerTodas(): Promise<AtencionBffDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto[]>(this.baseUrl),
      );
      return response.data.map((atencion) => AtencionMapper.toBffDto(atencion));
    } catch {
      throw new InternalServerErrorException(
        'Error al obtener el listado de atenciones desde el servidor central',
      );
    }
  }

  async obtenerPorId(id: string): Promise<AtencionBffDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionApiDto>(`${this.baseUrl}/${id}`),
      );
      return AtencionMapper.toBffDto(response.data);
    } catch (error) {
      const axiosError = error as AxiosError;
      if (axiosError.response?.status === 404) {
        throw new NotFoundException(`La atención médica con ID ${id} no fue encontrada`);
      }
      throw new InternalServerErrorException(
        'Error de comunicación con el sistema hospitalario central',
      );
    }
  }
}