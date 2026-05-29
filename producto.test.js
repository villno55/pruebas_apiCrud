const request = require('supertest')

const api = request('http://localhost:3000')

describe('API Productos', () => {

    let productoId

    test('Debe crear producto', async () => {
        const res = await api
            .post('/api/productos')
            .send({
                codigo: 1,
                nombre: 'Asador',
                precio: 2500000,
                categoria: 'Electrodomestico'
            })

        expect(res.statusCode).toBe(201)
        expect(res.body.nombre).toBe('Asador')

        productoId = res.body._id
    })

    test('Debe obtener productos', async () => {
        const res = await api.get('/api/productos')

        expect(res.statusCode).toBe(200)
    })

    test('Debe obtener producto por id', async () => {
        const res = await api.get(`/api/productos/${productoId}`)

        expect(res.statusCode).toBe(200)
    })

    test('Debe actualizar producto', async () => {
        const res = await api
            .put(`/api/productos/${productoId}`)
            .send({
                nombre: 'Asador nuevo'
            })

        expect(res.statusCode).toBe(200)
    })

    test('Debe eliminar producto', async () => {
        const res = await api.delete(`/api/productos/${productoId}`)

        expect(res.statusCode).toBe(200)
    })
})