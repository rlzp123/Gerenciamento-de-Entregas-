# Gerenciamento de Entregas
## Industrial Control Tower

Página web para acompanhar entregas relacionadas aos pedidos da operação. A tela reúne os principais dados logísticos e permite manter os registros organizados em um só lugar.

## O que a página oferece

- Visão geral com total de entregas, pendentes, em transporte e concluídas.
- Cadastro de novas entregas.
- Edição e exclusão de registros.
- Busca por número do pedido, cliente ou destino.
- Filtro por situação da entrega.
- Identificação visual de entregas atrasadas.
- Layout adaptado para computador e celular.

## Como executar

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` no navegador.
3. Clique em **Nova entrega** para cadastrar um registro.
4. Use os campos de busca e filtro para localizar entregas.
5. Informe a data realizada quando a entrega for concluída; se deixar em branco, o sistema registra a data atual ao salvar como entregue.
6. Edite ou exclua registros pelos ícones da tabela.

Não é necessário instalar dependências ou configurar um servidor para testar a interface.

## Arquivos

| Arquivo | Finalidade |
|---|---|
| `index.html` | Estrutura da página e formulário |
| `style.css` | Estilos e adaptação para telas menores |
| `app.js` | Cadastro, edição, exclusão, busca, filtros e datas realizadas |

## Armazenamento

A data realizada é armazenada separadamente da data prevista. Ao salvar uma entrega com status **Entregue**, se a data realizada não for informada, o sistema registra a data atual.

Nesta primeira versão, os registros ficam salvos no `localStorage` do navegador utilizado. Isso permite testar o fluxo sem backend, mas os dados não são compartilhados entre dispositivos ou usuários. A integração com API e banco de dados poderá ser feita em uma próxima etapa.

Os registros iniciais são exemplos demonstrativos e podem ser editados ou removidos.

---

**Projeto:** Industrial Control Tower  
**Módulo:** Gerenciamento de Entregas
