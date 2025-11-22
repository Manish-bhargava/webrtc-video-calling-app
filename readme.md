# it is peer to peer connection ;
the both machine are directly connected to each other;
webrts helps u to avoid server condtion ;
both webrctc and webscokets can be used for real time communication ;
websocktet is bi directional connection with server to each socket;
websockets are based on tcp proctol wich means they do relible data transfer;
webrtc based on udp based  protocol and less reliable..which does not require realibler data trandfer so it is much more faster;
in wertc to client are direclty communicate with each other;
whenever any infromation is pass thorught webrtc we callled it as signaling ;
for both the client to actullay know each other we need to setup some mechnism;
turn server->a turn server in webrtc communication is used to relay data between peers;
we nedd turn server when a direct connection is not possible ;
there are free google turn server;.. u dont need your own;
once the cline know about each other .. we dont need client to connect with each other;
when we get the info thoough thw turn server the they used  somthing alled sdp(seesion descption protocol) it is 
#    object that contains info about the connection or communtionc that to happen .. it will be audio or vidio type 
# nat (network address translation)-:
# ipv4-:theire is a limited number of ipv4 combination so we use ipv6;
if u want to connect to internet u want a public ipv4 adresss;
all our deivces in hime conencted to router and a router has a public ipv4 adress and al other ellemnet and devices coonecteed to it in our home is haivng a private ipv4 adress;
inside the router we have NAT 
now suppose any other device want to connect to ohter deivce in our home so first req comest to router to at his public ip adress then what nat does is .. convert that requeest and map it to private ip adress taht want to connect;
because of nat that public ip and private ip communcaite with each other;
first hurdle is that client do not dedicated public ipv4 as they have private ip;
 and instead the router has it ;
 and another hurdle is machines connected to the router dont know the public ip all together (of router);
 webrtc in p2p but it is not pure p2p ;
 for connection 2 client via webrtc .. we nedd to first excahnge a few exchnage bewteeen the clients;
 so we send somthing calles as sdp (session desc protocol);
 it sdp contains -: descriptopn of multimedia content;
 format;
 encryprtion;
 c1 (client 1) sends sdp to c2 and c2 accepts the offer and send teh answer sdp to c2;()
 after this handshek; the cient whoever started this handshek has to send the ice candidate  and c2 has accept the candidate and then the connection has established;
 ice candidate->
 to do this sdp handshek we need a singling server;
 then once the connetion has a setup tehn we dont not need signlong server;
 c1 does not know his own public ip adress they know private ip adress oly
 #stun server-> session traversal utility for nat ;
 it allows client machinies to find out their public ip ;
  as they req stun server then the req go through router to stun adn tehn they return theri ip adress;
  # their can be 5 % cases that may be due to firewall or someting else a direct connection btw client is not possible .. so fir this we need one more intermiedtqia the layer to relay teh information 
  # turn server -> terversalk using realy nat -:to bypass all of these resrtircatiojn 

  c1 creates commuotn aitn with turn server and c2 also do that and cokmmuncaiotn happen vai turn server;
  singliing is one time frend and stun is difrent ;
  ice candidate is :contains all the details about the avalible methods to communicate ..
  can u doo teh direct conneciton or u nedd turn server .. like which is best way to communicate;
  ice candtiarte server as adress tethat devices used to connect with eact other voer teh ijnternet l
  peer js act as your sigleing server;
  #sfu .. signle forwading unit ;
  u maintain teh single sevrer ;; tehy are not going to directly communcate with each toher ; teh central serve collects teh data .. and send the data to each clients;
  so we are going to use node srever as a sfus ;
  





