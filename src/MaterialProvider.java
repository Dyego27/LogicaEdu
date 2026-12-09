
package br.com.logicaedu.formacao;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

public final class MaterialProvider extends ContentProvider {
    @Override public boolean onCreate() { return true; }
    private File resolve(Uri uri) throws FileNotFoundException {
        String key=uri.getLastPathSegment();
        if (key==null || uri.getPathSegments().size()!=1 || !key.matches("[a-f0-9-]{36}")) {
            throw new FileNotFoundException();
        }
        File file=new File(new File(getContext().getFilesDir(),"attachments"),key);
        if(!file.isFile())throw new FileNotFoundException();
        return file;
    }
    @Override public ParcelFileDescriptor openFile(Uri uri,String mode) throws FileNotFoundException {
        if(!"r".equals(mode))throw new FileNotFoundException();
        return ParcelFileDescriptor.open(resolve(uri),ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public Cursor query(Uri uri,String[] projection,String selection,String[] selectionArgs,String sort) {
        String[] columns=projection==null?new String[]{OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE}:projection;
        MatrixCursor cursor=new MatrixCursor(columns);
        try {
            File file=resolve(uri);
            String name=getContext().getSharedPreferences("attachment_names",0).getString(file.getName(),"material");
            MatrixCursor.RowBuilder row=cursor.newRow();
            for(String column:columns) {
                if(OpenableColumns.DISPLAY_NAME.equals(column))row.add(name);
                else if(OpenableColumns.SIZE.equals(column))row.add(file.length());
                else row.add(null);
            }
        } catch (FileNotFoundException ignored) {}
        return cursor;
    }
    @Override public String getType(Uri uri) { return "application/octet-stream"; }
    @Override public Uri insert(Uri uri,ContentValues values) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri uri,String selection,String[] selectionArgs) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri,ContentValues values,String selection,String[] selectionArgs) { throw new UnsupportedOperationException(); }
}

