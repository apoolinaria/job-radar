class CreateRoomImages < ActiveRecord::Migration[8.1]
  def change
    create_table :room_images do |t|
      t.timestamps
    end
  end
end
