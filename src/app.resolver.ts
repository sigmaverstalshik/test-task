import { Args, Query, Resolver } from '@nestjs/graphql';
import { calculateBalance } from './balance.js';
import { PrismaService } from './prisma/prisma.service.js';
import { User } from './user.model.js';

@Resolver()
export class AppResolver {
  constructor(private readonly prisma: PrismaService) {}

  @Query(() => String)
  ping(): string {
    return 'pong';
  }

  @Query(() => User, { nullable: true })
  async user(@Args('name') name: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: { name },
      include: {
        accounts: {
          orderBy: { id: 'asc' },
          include: { incoming: true, outgoing: true },
        },
      },
    });

    if (!user) return null;

    return {
      name: user.name,
      accounts: user.accounts.map(({ id, currency, incoming, outgoing }) => ({
        id,
        currency,
        ...calculateBalance(incoming, outgoing),
      })),
    };
  }
}
