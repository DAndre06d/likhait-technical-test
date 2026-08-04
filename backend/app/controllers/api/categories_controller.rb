class Api::CategoriesController < ApplicationController
  def index
    categories = Category.order(:name)
    render json: categories
  end

  def create
    category = Category.new(category_params)
    if category.save
      render json: category, status: :created #http 201 resp 
    else 
      render json: { errors: category.errors.full_messages }, status: :unprocessable_entity #http 422 resp 
    end 
  end

  private

  def category_params
    params.require(:category).permit(:name)
  end
end
