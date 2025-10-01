import {
    IonPage, IonHeader, IonToolbar, IonTitle, IonContent,
    IonCard, IonCardContent, IonGrid, IonRow, IonCol,
    IonList, IonItem, IonLabel, IonIcon, IonBadge, IonButtons, IonMenuButton
} from "@ionic/react";
import { mailOutline, schoolOutline, personCircleOutline, bookOutline } from "ionicons/icons";

const perfil = {
    nombre: "Luis Pablo",
    apellido: "Laureano Montero",
    matricula: "2017-5551",
    correo: "20175551@itla.edu.do",
    foto: "/assets/foto2x2.jpeg",
    asignatura: "Desarrollo de aplicaciones moviles"
};

export default function Inicio() {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar color="primary">
                    <IonTitle>Inicio</IonTitle>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
                <IonGrid fixed>
                    <IonRow className="ion-justify-content-center">
                        <IonCol size="12" sizeMd="4">
                            <IonCard>
                                <IonCardContent style={{ textAlign: "center" }}>
                                    <img
                                        src={perfil.foto}
                                        alt="Foto"
                                        style={{
                                            width: 160, height: 180, objectFit: "cover",
                                            borderRadius: 12, display: "block", margin: "0 auto 12px"
                                        }}
                                    />
                                    <h2 style={{ margin: "8px 0" }}>
                                        {perfil.nombre} {perfil.apellido}
                                    </h2>
                                    <IonBadge color="medium" style={{ marginTop: 4 }}>
                                        <IonIcon icon={personCircleOutline} style={{ marginRight: 6 }} />
                                        Perfil
                                    </IonBadge>
                                </IonCardContent>
                            </IonCard>
                        </IonCol>

                        <IonCol size="12" sizeMd="8">
                            <IonCard>
                                <IonCardContent>
                                    <IonList lines="full">
                                        <IonItem>
                                            <IonIcon slot="start" icon={schoolOutline} />
                                            <IonLabel>
                                                <h3>Matricula</h3>
                                                <p>{perfil.matricula}</p>
                                            </IonLabel>
                                        </IonItem>
                                        <IonItem>
                                            <IonIcon slot="start" icon={mailOutline} />
                                            <IonLabel>
                                                <h3>Correo</h3>
                                                <p>{perfil.correo}</p>
                                            </IonLabel>
                                        </IonItem>
                                        <IonItem>
                                            <IonIcon slot="start" icon={bookOutline} />
                                            <IonLabel>
                                                <h3>Asignatura</h3>
                                                <p>{perfil.asignatura}</p>
                                            </IonLabel>
                                        </IonItem>
                                    </IonList>
                                </IonCardContent>
                            </IonCard>
                        </IonCol>
                    </IonRow>
                </IonGrid>
            </IonContent>
        </IonPage>
    );
}
