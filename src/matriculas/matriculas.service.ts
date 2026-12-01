import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMatriculaDto } from './dto/create-matricula.dto.js';
import { UpdateMatriculaDto } from './dto/update-matricula.dto.js';

@Injectable()
export class MatriculasService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.matricula.findMany({
      include: { curso: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.matricula.findMany({
      where: { userId },
      include: { curso: true },
    });
  }

  async findOne(id: number) {
    const matricula = await this.prisma.matricula.findUnique({
      where: { id },
      include: { curso: true },
    });
    if (!matricula) {
      throw new NotFoundException('Matrícula no encontrada');
    }
    return matricula;
  }

  create(userId: number, createMatriculaDto: CreateMatriculaDto) {
    return this.prisma.matricula.create({
      data: {
        userId,
        cursoId: createMatriculaDto.cursoId,
        mensaje: createMatriculaDto.mensaje,
      },
    });
  }

  async update(id: number, updateMatriculaDto: UpdateMatriculaDto) {
    return this.prisma.$transaction(async (prisma) => {
      const matricula = await prisma.matricula.findUnique({
        where: { id },
      });
      if (!matricula) {
        throw new NotFoundException('Matrícula no encontrada');
      }

      if (
        matricula.estado === 'PENDIENTE' &&
        updateMatriculaDto.estado === 'APROBADA'
      ) {
        const curso = await prisma.curso.findUnique({
          where: { id: matricula.cursoId },
          select: { cupos: true },
        });
        if (!curso) {
          throw new NotFoundException('Curso no encontrado');
        }
        if (curso.cupos <= 0) {
          throw new NotFoundException('El curso no tiene cupos disponibles');
        }

        await prisma.curso.update({
          where: { id: matricula.cursoId },
          data: { cupos: { decrement: 1 } },
        });
      }

      return prisma.matricula.update({
        where: { id },
        data: { estado: updateMatriculaDto.estado },
      });
    });
  }
}
