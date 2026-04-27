import { NextResponse } from 'next/server';
import { BoxClient, BoxDeveloperTokenAuth } from 'box-node-sdk';
import { Readable } from 'stream';

export async function POST(req: Request) {
  try {
    if (!process.env.BOX_ACCESS_TOKEN) {
      return NextResponse.json({ error: 'Box Access Token is not configured in .env.local' }, { status: 500 });
    }

    const auth = new BoxDeveloperTokenAuth({ token: process.env.BOX_ACCESS_TOKEN });
    const client = new BoxClient({ auth });

    const formData = await req.formData();
    const file = formData.get('file') as Blob;
    const fileName = formData.get('fileName') as string;

    if (!file || !fileName) {
      return NextResponse.json({ error: 'File and fileName are required' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const stream = new Readable();
    stream.push(buffer);
    stream.push(null);

    // Upload file to the root folder (id: '0')
    const uploadedFile = await client.uploads.uploadFile({
      attributes: {
        name: fileName,
        parent: { id: '0' }
      },
      file: stream as any
    });

    const fileId = uploadedFile.entries[0].id;

    // Create a shared link so the user can actually watch the video back
    let videoUrl = '';
    try {
      const updatedFile = await client.files.updateFileById(fileId, {
        sharedLink: { access: 'open' }
      });
      videoUrl = updatedFile.sharedLink?.downloadUrl || '';
    } catch (e) {
      console.error('Failed to create shared link', e);
    }

    return NextResponse.json({ 
      success: true, 
      boxFileId: fileId,
      fileName: uploadedFile.entries[0].name,
      videoUrl
    });
  } catch (error: any) {
    console.error('Box Upload Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to upload to Box' }, { status: 500 });
  }
}
