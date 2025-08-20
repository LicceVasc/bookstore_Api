 import autorModel from './autorModel.js'
 import livrosModel from './livrosModel.js'

 //Relacionamento M:N
 autorModel.belongsToMany(livrosModel, {
 through: 'autores_livros', // Qual é o nome da tabela associativa
 foreignKey: 'autor_id',
 otherKey: 'livro_id'
 })
 livrosModel.belongsToMany(autorModel, {
 through: 'autores_livros', // Qual é o nome da tabela associativa
 foreignKey: 'livro_id',
 otherKey: 'autor_id'
 })

 export {  autorModel, livrosModel };