import prisma from "../prisma/client.js";

export async function tasks () {
    return await prisma.task.findMany();
}

export async function create (title) {
    return prisma.task.create({
        data: {
            title
        }
    });
}

export async function modify (id, data) {
    return prisma.task.update({
        where: { id },
        data 
    })
}

export async function remove (id) {
    const result =  await prisma.task.deleteMany({
        where: { id }
    });

    return result.count > 0;
}