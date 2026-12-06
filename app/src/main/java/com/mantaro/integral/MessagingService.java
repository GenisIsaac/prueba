package com.mantaro.integral;
public class MessagingService extends com.google.firebase.messaging.FirebaseMessagingService {
 @Override public void onNewToken(String token) { getSharedPreferences("fcm",0).edit().putString("token",token).apply(); }
 @Override public void onMessageReceived(com.google.firebase.messaging.RemoteMessage m) {
  android.app.NotificationManager nm=getSystemService(android.app.NotificationManager.class);
  if(android.os.Build.VERSION.SDK_INT>=26) nm.createNotificationChannel(new android.app.NotificationChannel("mantaro_eventos","Avisos agrícolas",android.app.NotificationManager.IMPORTANCE_DEFAULT));
  if(android.os.Build.VERSION.SDK_INT>=33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=android.content.pm.PackageManager.PERMISSION_GRANTED) return;
  String title=m.getNotification()!=null?m.getNotification().getTitle():m.getData().get("title");
  String body=m.getNotification()!=null?m.getNotification().getBody():m.getData().get("body");
  nm.notify((int)System.currentTimeMillis(),new androidx.core.app.NotificationCompat.Builder(this,"mantaro_eventos").setSmallIcon(android.R.drawable.ic_dialog_info).setContentTitle(title).setContentText(body).setAutoCancel(true).build());
 }
}
