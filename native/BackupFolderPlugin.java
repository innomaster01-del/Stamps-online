package com.innomaster.stamps;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.UriPermission;
import android.database.Cursor;
import android.net.Uri;
import android.provider.DocumentsContract;

import androidx.activity.result.ActivityResult;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;

/**
 * גיבוי לתיקייה שהמשתמש בוחר בטלפון.
 * המשתמש בוחר תיקייה פעם אחת (בורר התיקיות של אנדרואיד), והאפליקציה מקבלת הרשאה קבועה לכתוב רק אליה.
 * התיקייה נשארת גם אם מוחקים את האפליקציה.
 */
@CapacitorPlugin(name = "BackupFolder")
public class BackupFolderPlugin extends Plugin {

    private static final String PREFS = "backup_folder";
    private static final String KEY_TREE = "tree";
    private static final int RW = Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION;

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private Uri savedTree() {
        String s = prefs().getString(KEY_TREE, null);
        return s == null ? null : Uri.parse(s);
    }

    private boolean canWrite(Uri tree) {
        if (tree == null) return false;
        for (UriPermission p : getContext().getContentResolver().getPersistedUriPermissions()) {
            if (p.getUri().equals(tree) && p.isReadPermission() && p.isWritePermission()) return true;
        }
        return false;
    }

    private String folderName(Uri tree) {
        try {
            Uri doc = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
            try (Cursor c = getContext().getContentResolver().query(
                    doc, new String[] { DocumentsContract.Document.COLUMN_DISPLAY_NAME }, null, null, null)) {
                if (c != null && c.moveToFirst()) return c.getString(0);
            }
        } catch (Exception ignored) {
        }
        return "";
    }

    /** [documentId, displayName] לכל קובץ בתיקייה */
    private List<String[]> children(Uri tree) {
        List<String[]> out = new ArrayList<>();
        Uri kids = DocumentsContract.buildChildDocumentsUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree));
        try (Cursor c = getContext().getContentResolver().query(kids, new String[] {
                DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME
        }, null, null, null)) {
            while (c != null && c.moveToNext()) out.add(new String[] { c.getString(0), c.getString(1) });
        } catch (Exception ignored) {
        }
        return out;
    }

    @PluginMethod
    public void status(PluginCall call) {
        Uri tree = savedTree();
        JSObject r = new JSObject();
        boolean ok = canWrite(tree);
        r.put("set", ok);
        if (ok) r.put("folder", folderName(tree));
        call.resolve(r);
    }

    @PluginMethod
    public void pick(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        i.addFlags(RW | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION | Intent.FLAG_GRANT_PREFIX_URI_PERMISSION);
        startActivityForResult(call, i, "onPicked");
    }

    @ActivityCallback
    private void onPicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Intent data = result.getData();
        if (result.getResultCode() != Activity.RESULT_OK || data == null || data.getData() == null) {
            call.reject("cancelled");
            return;
        }
        Uri tree = data.getData();
        ContentResolver cr = getContext().getContentResolver();
        try {
            cr.takePersistableUriPermission(tree, RW);
        } catch (Exception e) {
            call.reject("permission: " + e.getMessage());
            return;
        }
        Uri old = savedTree();
        if (old != null && !old.equals(tree)) {
            try {
                cr.releasePersistableUriPermission(old, RW);
            } catch (Exception ignored) {
            }
        }
        prefs().edit().putString(KEY_TREE, tree.toString()).apply();
        JSObject r = new JSObject();
        r.put("set", true);
        r.put("folder", folderName(tree));
        call.resolve(r);
    }

    @PluginMethod
    public void forget(PluginCall call) {
        Uri tree = savedTree();
        if (tree != null) {
            try {
                getContext().getContentResolver().releasePersistableUriPermission(tree, RW);
            } catch (Exception ignored) {
            }
        }
        prefs().edit().remove(KEY_TREE).apply();
        call.resolve();
    }

    /**
     * מעתיק קובץ מהמטמון של האפליקציה לתיקייה שנבחרה, ומשאיר רק את הגיבויים האחרונים.
     * path: כתובת file:// של הקובץ במטמון. name: שם הקובץ בתיקייה. keep: כמה גיבויים לשמור.
     */
    @PluginMethod
    public void save(PluginCall call) {
        final String src = call.getString("path");
        final String name = call.getString("name");
        final String prefix = call.getString("prefix", "timekeeper-backup-");
        final Integer keepObj = call.getInt("keep", 4);
        final int keep = keepObj == null ? 4 : Math.max(1, keepObj);
        final Uri tree = savedTree();
        if (src == null || name == null) {
            call.reject("missing path or name");
            return;
        }
        if (!canWrite(tree)) {
            call.reject("no-folder");
            return;
        }
        getBridge().execute(() -> {
            ContentResolver cr = getContext().getContentResolver();
            File file = new File(Uri.parse(src).getPath());
            try {
                String treeId = DocumentsContract.getTreeDocumentId(tree);
                Uri parent = DocumentsContract.buildDocumentUriUsingTree(tree, treeId);
                // גיבוי מאותו יום מוחלף
                for (String[] k : children(tree)) {
                    if (name.equals(k[1])) {
                        try {
                            DocumentsContract.deleteDocument(cr, DocumentsContract.buildDocumentUriUsingTree(tree, k[0]));
                        } catch (Exception ignored) {
                        }
                    }
                }
                Uri doc = DocumentsContract.createDocument(cr, parent, "application/zip", name);
                if (doc == null) throw new IOException("could not create file");
                long bytes = 0;
                try (InputStream in = new FileInputStream(file); OutputStream out = cr.openOutputStream(doc, "w")) {
                    if (out == null) throw new IOException("could not open file");
                    byte[] buf = new byte[1 << 16];
                    int n;
                    while ((n = in.read(buf)) > 0) {
                        out.write(buf, 0, n);
                        bytes += n;
                    }
                }
                // ניקוי: רק הגיבויים האחרונים נשארים
                List<String[]> mine = new ArrayList<>();
                for (String[] k : children(tree)) {
                    if (k[1] != null && (k[1].startsWith(prefix) || k[1].startsWith("stamps-backup-")) && k[1].endsWith(".zip")) mine.add(k);
                }
                mine.sort((a, b) -> b[1].compareTo(a[1]));
                int removed = 0;
                for (int i = keep; i < mine.size(); i++) {
                    try {
                        if (DocumentsContract.deleteDocument(cr, DocumentsContract.buildDocumentUriUsingTree(tree, mine.get(i)[0]))) removed++;
                    } catch (Exception ignored) {
                    }
                }
                JSObject r = new JSObject();
                r.put("name", name);
                r.put("folder", folderName(tree));
                r.put("bytes", bytes);
                r.put("removed", removed);
                call.resolve(r);
            } catch (Exception e) {
                call.reject("write: " + e.getMessage());
            } finally {
                //noinspection ResultOfMethodCallIgnored
                file.delete();
            }
        });
    }
}
