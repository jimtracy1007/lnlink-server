const { getTransactionsByFilter } = require('../db/lndSqliteService')
const getTransactions = async (args) => {
    const { network, type, page_index, page_size } = args
    if (network === 'lightning') {
        const { list, total } = await getTransactionsByFilter({
            limit: page_size,
            offset: (page_index - 1) * page_size,
            type
        })
        return {
            list,
            total
        }
    }
    return {
        list: [],
        total: 0
    }
}
module.exports = {
    getTransactions
}