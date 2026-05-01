import { useCallback, useMemo, useState } from "react";
import { Blob, DirectUpload, DirectUploadDelegate } from "activestorage";

const HOSTNAME = "http://localhost:3000";

export default function useDirectUpload({ keyPrefix, service = "amazon", useFilename = false }: { keyPrefix: string, service: string, useFilename: boolean }) {
    const defaultService = "amazon";
    const [blob, setBlob] = useState<Blob>();
    const [imageUrl, setImageUrl] = useState<string>();

    const delegate: DirectUploadDelegate = useMemo(
        () => ({
            directUploadWillCreateBlobWithXHR: (xhr: XMLHttpRequest) => {
                xhr.setRequestHeader("Key-Prefix", keyPrefix);
                xhr.setRequestHeader("Service", defaultService || service);
                if (useFilename) xhr.setRequestHeader("Use-Filename", "true");
            },
        }),
        [defaultService, keyPrefix, service, useFilename],
    );

    const reset = useCallback(() => {
        setBlob(undefined);
        setImageUrl(undefined);
    }, []);

    const attachBlob = useCallback(async (signedId: string) => {
        const response = await fetch(`${HOSTNAME}/api/v1/room_images`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ signed_id: signedId }),
        });
        const data = await response.json();
        if (response.ok) {
            setImageUrl(data.url);
        } else {
            console.error("Failed to attach blob:", data.errors);
        }
    }, []);

    const upload = useCallback(
        (file: File) => {
            const directUpload = new DirectUpload(file, `${HOSTNAME}/api/v1/direct_uploads`, delegate);
            directUpload.create((error: Error, b: Blob) => {
                if (error) {
                    console.error(error);
                } else {
                    setBlob(b);
                    attachBlob(b.signed_id);
                }
            });
        },
        [delegate, attachBlob],
    );

    return { upload, reset, blob, imageUrl };
}
