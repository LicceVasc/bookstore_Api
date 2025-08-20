 // Importar os 2 modelosselect JOINS
 import { autorModel, livrosModel } from '../models/associations.js'

 export const cadastrarLivro = async(req, res) => {
 const {titulo, descricao, isbn, ano_publicacao, genero, quantidade_total, quantidade_disponivel, autores} = req.body;

 if(!titulo){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo título não pode ser nulo"
    })
    return
 }
 if(!descricao){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo descricao não pode ser nulo"
    })
    return
 }
 if(!isbn){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo isbn não pode ser nulo"
    })
    return
 }
 if(!ano_publicacao){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo ano_publicacao não pode ser nulo"
    })
    return
 }
 if(!genero){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo genero não pode ser nulo"
    })
    return
 }
 if(!quantidade_total){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo quantidade_total não pode ser nulo"
    })
    return
 }
 if(!quantidade_disponivel){
    res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo quantidade_disponivel não pode ser nulo"
    })
    return
 }

 if(!Array.isArray(autores) || autores.length === 0 ){
     res.status(404).json({
        erro: "Campo inválido",
        mensagem: "Campo autores não pode ser nulo e deve conter pelo menos 1 autor"
    })
    return
 }
 console.log('autore ====> ',autores)
 try {
    // Encontrar os autores na tabela pelo array de ID recebidos
    const autoresEncontrados = await autorModel.findAll({
      where: {
         id: autores
      }
    })

    console.log(autoresEncontrados)
    // Validar se encontrou autores
    if(autoresEncontrados.length !== autores.length){
      res.status(404).json({erro: "ID inválido", mensagem: "Um ou mais ID de autores são inválidos ou não existem"})
      return
    }

    // Inserir autores na tabela de livros
    const livro = await livrosModel.create({
      titulo,
      isbn,
      descricao,
      ano_publicacao,
      genero,
      quantidade_total,
      quantidade_disponivel
    })

    await livro.addAutores(autores) 
    // res.status(201).json({mensagem: "Livro cadastrado"})


    // Livro com autores
    const livrosComAutores = await livrosModel.findByPk(livro.id, {
      attributes: {exclude: ["created_at", "updated_at"]},
      include: {
         model: autorModel,
         attributes: {exclude: ["created_at", "updated_at"]},
         through: {attributes: []}
      }
    })
    res.status(200).json({mensage: "Livro cadastrado", livrosComAutores})

    
 } catch (error) {
    console.log(error)
    res.status(500).json({mensagem: "Internal server error"})
 }

 }