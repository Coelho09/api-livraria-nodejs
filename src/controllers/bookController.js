import {PrismaClient} from "@prisma/client";

const prisma = new PrismaClient();

export const getBooks = async (req, res) => {
    try {
    const books = await prisma.Book.findMany();

     res.status(200).json(books);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao buscar os livros"})
    }
}

export const getBookById = async (req, res) => {
   try {
    const livro = await prisma.Book.findUnique({
        where: {
            id: req.params.id
        }
    });

    if(!livro) {
        return res.status(404).json({ message: "Livro Não Encontrado" });
    }

    res.status(200).json(livro)
    } catch (error) {    
    console.error(error);
    return res.status(500).json({ message: "Livro Não Encontrado" });
      }
};

export const createBook = async (req, res) => {
    try {
        const newBook = await prisma.Book.create({
            data: {
                title: req.body.title,
                author: req.body.author,
                ISBN: req.body.ISBN,
                price: req.body.price,  
                category: req.body.category, 
                stock: req.body.stock 
            }
        })
    
        res.status(201).json(newBook);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Erro ao criar o livro" });
          }
};

export const updateBook = async (req, res) => {
     try {
        const updatedBook =await prisma.Book.update({
            where:{
                id: req.params.id
            },
            data: {
                title: req.body.title,
                author: req.body.author,
                ISBN: req.body.ISBN,
                price: req.body.price,  
                category: req.body.category, 
                stock: req.body.stock 
            }
        })
    
        res.status(200).json(updatedBook);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Livro Não Encontrado" });
          }
};

export const deleteBook = async (req, res) => {
    try {
    await prisma.Book.delete({
        where: {
            id: req.params.id
        }
    })

    res.status(200).json({ message: "Livro Deletado com Sucesso"})
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Livro Não Encontrado" });
      }
};

