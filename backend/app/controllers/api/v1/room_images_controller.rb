class Api::V1::RoomImagesController < ApplicationController
  def create
    room_image = RoomImage.new
    room_image.image.attach(params[:signed_id])
    if room_image.save
      render json: { url: url_for(room_image.image) }, status: :created
    else
      render json: { errors: room_image.errors.full_messages }, status: :unprocessable_entity
    end
  end
end
