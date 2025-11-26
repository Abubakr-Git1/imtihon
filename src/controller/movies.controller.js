import Movies from "../schema/movies.schema.js"
import { successRes } from "../utils/success-responce.js"
import { errorRes } from "../utils/error-responce.js"



class MoviesController {
    async create(req, res) {
        try {
            const newMovie = await Movies.create(req.body)
            return successRes(res, newMovie, 201)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async  findAll(_req, res) {
        try {
            const movies = await Movies.find()
            return successRes(res, movies)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async  findOne(req, res) {
        try {
            const movie = await Movies.findById(req.params?.id)
            return successRes(res, movie)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async update(req, res) {
        try {
            const movie = await Movies.findByIdAndUpdate(req.params?.id, req.body, {new: true})
            return successRes(res, movie)
        } catch (error) {
            return errorRes(res, error)
        }
    }

    async  remove(req, res) {
        try {  
            await Movies.findByIdAndDelete(req.params?.id)
            return successRes(res)
        } catch (error) {
            return errorRes(res, error)
        }
    }
}

export default new MoviesController;