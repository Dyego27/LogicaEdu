
package br.com.logicaedu.formacao;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.database.Cursor;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.pdf.PdfDocument;
import android.media.MediaPlayer;
import android.net.Uri;
import android.os.Bundle;
import android.provider.OpenableColumns;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.UUID;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "appassets.androidplatform.net";
    private static final String ATTACHMENTS = "attachments";
    private static final int PICK = 30;
    private static final int SAVE = 31;
    private static final long MAX_ATTACHMENT = 15 * 1024 * 1024;
    private WebView webView;
    private MediaPlayer player;
    private String pendingDocument;
    private String pendingTitle;
    private String pendingAttachment;

    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(235,232,248));
        getWindow().setNavigationBarColor(Color.WHITE);
        int appearance = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
        if (android.os.Build.VERSION.SDK_INT >= 26) appearance |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
        getWindow().getDecorView().setSystemUiVisibility(appearance);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.rgb(235,232,248));
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);
        webView.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !isAppUrl(request.getUrl());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (!isAppUrl(url)) return notFound();
                String path = url.getPath();
                if (path == null || !path.matches("/[A-Za-z0-9_.-]+")) return notFound();
                String name = path.substring(1);
                try {
                    return new WebResourceResponse(mime(name), encoding(name), getAssets().open(name));
                } catch (IOException e) {
                    return notFound();
                }
            }
        });
        webView.addJavascriptInterface(new AppBridge(),"LogicaAndroid");
        setContentView(webView);
        if (savedInstanceState != null) {
            pendingTitle = savedInstanceState.getString("title");
            pendingDocument = savedInstanceState.getString("document");
            pendingAttachment = savedInstanceState.getString("attachment");
        }
        webView.loadUrl("https://" + ORIGIN + "/index.html");
    }

    private static boolean isAppUrl(Uri uri) {
        return "https".equals(uri.getScheme()) && ORIGIN.equals(uri.getHost());
    }
    private static WebResourceResponse notFound() {
        return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,null);
    }
    private static String encoding(String name) {
        return name.endsWith(".html") || name.endsWith(".css") || name.endsWith(".js") ? "UTF-8" : null;
    }
    private static String mime(String name) {
        if (name.endsWith(".html")) return "text/html";
        if (name.endsWith(".css")) return "text/css";
        if (name.endsWith(".js")) return "application/javascript";
        if (name.endsWith(".jpg")) return "image/jpeg";
        if (name.endsWith(".ttf")) return "font/ttf";
        if (name.endsWith(".wav")) return "audio/wav";
        return "application/octet-stream";
    }
    @Override protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putString("title",pendingTitle);
        out.putString("document",pendingDocument);
        out.putString("attachment",pendingAttachment);
    }
    @Override public void onBackPressed() {
        webView.evaluateJavascript("window.androidBack && window.androidBack()",null);
    }
    @Override protected void onStop() {
        super.onStop();
        if (player != null) {
            player.release();
            player = null;
        }
    }

    public final class AppBridge {
        @JavascriptInterface public void leave() { runOnUiThread(() -> finish()); }
        @JavascriptInterface public void celebrate() {
            runOnUiThread(() -> {
                if (player != null) player.release();
                try (android.content.res.AssetFileDescriptor afd = getAssets().openFd("celebrate.wav")) {
                    player = new MediaPlayer();
                    player.setDataSource(afd.getFileDescriptor(),afd.getStartOffset(),afd.getLength());
                    player.setAudioAttributes(new android.media.AudioAttributes.Builder()
                            .setUsage(android.media.AudioAttributes.USAGE_MEDIA)
                            .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
                    player.setOnPreparedListener(MediaPlayer::start);
                    player.setOnCompletionListener(playing -> {
                        if (playing == player) { playing.release(); player = null; }
                    });
                    player.prepareAsync();
                } catch (IOException | RuntimeException e) {
                    if (player != null) { player.release(); player = null; }
                }
            });
        }
        @JavascriptInterface public void openLink(String link) {
            runOnUiThread(() -> {
                Uri uri=Uri.parse(link);
                if (!"https".equals(uri.getScheme()) && !"http".equals(uri.getScheme())) return;
                launch(new Intent(Intent.ACTION_VIEW,uri));
            });
        }
        @JavascriptInterface public void pickAttachment() {
            runOnUiThread(() -> {
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try { startActivityForResult(pick,PICK); }
                catch (RuntimeException e) { notifyPage("Seletor de arquivos indisponível."); }
            });
        }
        @JavascriptInterface public void savePdf(String title,String json) {
            runOnUiThread(() -> {
                pendingDocument=json;
                pendingTitle=title;
                pendingAttachment=null;
                chooseDestination("application/pdf",title + ".pdf");
            });
        }
        @JavascriptInterface public void copyAttachment(String key,String name,String attachmentMime) {
            runOnUiThread(() -> {
                if (attachmentFile(key) == null) { notifyPage("Anexo indisponível."); return; }
                pendingAttachment=key;
                pendingTitle=name;
                pendingDocument=null;
                chooseDestination(attachmentMime,name);
            });
        }
        @JavascriptInterface public void shareResource(String text,String key,String attachmentMime) {
            runOnUiThread(() -> {
                Intent send=new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,text);
                if (attachmentFile(key) != null) {

                    Uri uri=Uri.parse("content://" + getPackageName() + ".materiais/" + key);
                    send.setType(attachmentMime.isEmpty() ? "application/octet-stream" : attachmentMime);
                    send.putExtra(Intent.EXTRA_STREAM,uri);
                    send.setClipData(ClipData.newRawUri("Material LogicaEdu",uri));
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                }
                launch(Intent.createChooser(send,"Compartilhar recurso"));
            });
        }
    }

    private void launch(Intent intent) {
        try { startActivity(intent); }
        catch (RuntimeException e) { notifyPage("Nenhum aplicativo disponível para esta ação."); }
    }
    private void chooseDestination(String type,String name) {
        Intent save = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType(type == null || type.isEmpty() ? "application/octet-stream" : type)
                .putExtra(Intent.EXTRA_TITLE,name.replaceAll("[/\\\\:*?\"<>|]","-"));
        try { startActivityForResult(save,SAVE); }
        catch (RuntimeException e) { notifyPage("Não foi possível selecionar onde salvar."); }
    }
    private void notifyPage(String message) {
        webView.evaluateJavascript("window.nativeNotice && window.nativeNotice("+JSONObject.quote(message)+")",null);
    }
    private File attachmentFile(String key) {
        if (!key.matches("[a-f0-9-]{36}")) return null;
        File file = new File(new File(getFilesDir(),ATTACHMENTS),key);
        return file.isFile() ? file : null;
    }
    @Override protected void onActivityResult(int code,int result,Intent data) {
        super.onActivityResult(code,result,data);
        if (result!=RESULT_OK || data==null || data.getData()==null) return;
        Uri uri=data.getData();
        if (code==PICK) {
            new Thread(() -> importAttachment(uri),"logica-import").start();
        } else if (code==SAVE) {
            String title=pendingTitle, document=pendingDocument, key=pendingAttachment;
            pendingTitle=null; pendingDocument=null; pendingAttachment=null;
            new Thread(() -> exportDocument(uri,title,document,key),"logica-export").start();
        }
    }
    private void importAttachment(Uri uri) {
        String name="material";
        try (Cursor cursor=getContentResolver().query(uri,new String[]{OpenableColumns.DISPLAY_NAME},null,null,null)) {
            if (cursor!=null && cursor.moveToFirst() && cursor.getString(0)!=null) name=cursor.getString(0);
        } catch (RuntimeException ignored) {}
        File directory=new File(getFilesDir(),ATTACHMENTS);
        if (!directory.exists() && !directory.mkdirs()) {
            runOnUiThread(() -> notifyPage("Não foi possível preparar o arquivo."));
            return;
        }
        String key=UUID.randomUUID().toString();
        File destination=new File(directory,key);
        try (InputStream in=getContentResolver().openInputStream(uri); OutputStream out=new FileOutputStream(destination)) {
            copy(in,out,MAX_ATTACHMENT);
            String type=getContentResolver().getType(uri);
            getSharedPreferences("attachment_names",MODE_PRIVATE).edit().putString(key,name).apply();
            String callback="window.nativeAttachment && window.nativeAttachment(" + JSONObject.quote(key)+","
                    +JSONObject.quote(name)+","+JSONObject.quote(type==null?"application/octet-stream":type)+")";
            runOnUiThread(() -> webView.evaluateJavascript(callback,null));
        } catch (Exception e) {
            destination.delete();
            runOnUiThread(() -> notifyPage("Não foi possível anexar. O limite é 15 MB."));
        }
    }
    private void exportDocument(Uri uri,String title,String json,String attachment) {
        try (OutputStream out=getContentResolver().openOutputStream(uri)) {
            if(out==null) throw new IOException("Missing destination");
            if(json!=null) {
                writePdf(title,new JSONArray(json),out);
            } else {
                File file=attachment==null?null:attachmentFile(attachment);
                if(file==null)throw new IOException("Missing attachment");
                try (InputStream in=new java.io.FileInputStream(file)) { copy(in,out,MAX_ATTACHMENT); }
            }
            runOnUiThread(() -> notifyPage("Arquivo salvo."));
        } catch (Exception e) {
            runOnUiThread(() -> notifyPage("Não foi possível salvar o arquivo."));
        }
    }
    private static void copy(InputStream in,OutputStream out,long limit) throws IOException {
        if(in==null)throw new IOException("Missing input");
        byte[] buffer=new byte[16384];
        long total=0;
        int count;
        while((count=in.read(buffer))!=-1) {
            total+=count;
            if(total>limit)throw new IOException("File too large");
            out.write(buffer,0,count);
        }
    }
    private static void writePdf(String title,JSONArray sections,OutputStream out) throws Exception {
        PdfDocument pdf=new PdfDocument();
        try {
            PdfWriter writer=new PdfWriter(pdf,title);
            for(int i=0;i<sections.length();i++) {
                JSONArray section=sections.getJSONArray(i);
                writer.section(section.getString(0),section.getString(1));
            }
            writer.finish();
            pdf.writeTo(out);
        } finally {
            pdf.close();
        }
    }
    private static final class PdfWriter {
        private final PdfDocument document;
        private final String title;
        private final Paint paint=new Paint(Paint.ANTI_ALIAS_FLAG);
        private PdfDocument.Page page;
        private Canvas canvas;
        private int index=0;
        private float y;

        PdfWriter(PdfDocument document,String title) {
            this.document=document;
            this.title=title;
            startPage();
        }
        void startPage() {
            if(page!=null)finish();
            page=document.startPage(new PdfDocument.PageInfo.Builder(595,842,++index).create());
            canvas=page.getCanvas();
            paint.setColor(Color.rgb(73,61,153));
            canvas.drawRect(0,0,595,9,paint);
            text("LogicaEdu",42,46,20,true,Color.rgb(73,61,153));
            y=83;
            paragraph(title,25,true);
            y+=13;
        }
        void section(String label,String body) {
            if(y>740)startPage();
            paragraph(label,13,true);
            y+=2;
            paragraph(body,11,false);
            y+=11;
        }
        void paragraph(String paragraph,int size,boolean bold) {
            paint.setTypeface(bold?Typeface.DEFAULT_BOLD:Typeface.DEFAULT);
            paint.setTextSize(size);
            android.text.StaticLayout layout = android.text.StaticLayout.Builder.obtain(
                    paragraph,0,paragraph.length(),new android.text.TextPaint(paint),511).build();
            for(int i=0;i<layout.getLineCount();i++) {
                if(y>778)startPage();
                String line=paragraph.substring(layout.getLineStart(i),layout.getLineEnd(i)).trim();
                text(line,42,y,size,bold,Color.rgb(29,27,42));
                y+=size*1.35f;
            }
        }
        void text(String line,float x,float baseline,int size,boolean bold,int color) {
            paint.setColor(color);
            paint.setTypeface(bold?Typeface.DEFAULT_BOLD:Typeface.DEFAULT);
            paint.setTextSize(size);
            canvas.drawText(line,x,baseline,paint);
        }
        void finish() {
            text("Formação em BNCC de Computação   •   "+index,42,809,10,false,Color.rgb(102,98,118));
            document.finishPage(page);
            page=null;
        }
    }
}




