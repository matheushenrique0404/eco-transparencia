import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { ETLJob } from '../src/jobs/etl-job'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@eco-transparencia.com' },
    update: {},
    create: {
      email: 'admin@eco-transparencia.com',
      senhaHash: hashedPassword,
      papel: 'admin'
    }
  })

  console.log('✅ Usuário admin criado:', admin.email)

  // Usar ETL Job para criar dados de exemplo
  const etlJob = new ETLJob()
  await etlJob.criarDadosExemplo()

  console.log('🎉 Seed concluído com sucesso!')
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
