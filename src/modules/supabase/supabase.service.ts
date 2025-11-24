import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
    private supabase: SupabaseClient;

    constructor() {
        this.supabase = createClient(
            //   process.env.SUPABASE_URL as string,
            "https://ttkpdajlofmmucpddzhz.supabase.co",
            //   process.env.SUPABASE_KEY as string
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR0a3BkYWpsb2ZtbXVjcGRkemh6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1ODExMjkzNCwiZXhwIjoyMDczNjg4OTM0fQ.NAjV-unCZgEaTRxALXr7RtiSi37kFYYpOMBZTgCZiWA"
        );
    }

    async uploadImage(file: Express.Multer.File, bucket: string, path: string): Promise<string> {
        const { data, error } = await this.supabase.storage.from(bucket).upload(path, file.buffer, {
            contentType: file.mimetype,
            upsert: true,
        });
        if (error) {
            console.log(error);
            throw error;
        }
        // Lấy public URL
        const { publicUrl } = this.supabase.storage.from(bucket).getPublicUrl(path).data;
        return publicUrl;
    }
}
