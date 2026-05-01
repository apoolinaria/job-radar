module Api::V1
  class DirectUploadsController < ActiveStorage::DirectUploadsController
    def create
      
      key = blob_args[:key]
      blob = ActiveStorage::Blob.find_by(key: key)
      blob ||= ActiveStorage::Blob.create_before_direct_upload!(**blob_args)
      render json: direct_upload_json(blob)
    end

    private 
    
    def blob_args
      args = direct_upload_params
      if blob_key_prefix
        key = ActiveStorage::Blob.generate_unique_secure_token
        args[:key] = "#{blob_key_prefix}#{use_filename? ? direct_upload_params[:filename] : key}"
      end
      args[:service_name] = service.to_sym if service
      args.to_h.symbolize_keys
    end

    def direct_upload_params
      params.require(:blob).permit(:filename, :byte_size, :checksum, :content_type, metadata: {})
    end

    def blob_key_prefix
      request.headers['Key-Prefix']
    end

    def service
      request.headers['Service']
    end

    def use_filename?
      request.headers['Use-Filename']
    end
  end
end