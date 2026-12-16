/**
 * Fotos de los vinos con el fondo «Crema» (16/12/2026).
 *
 * El dueño eligió en el hilo de fondos (6 colores y 3 cremas) el «Crema 1 · muy
 * claro» (#f5eee0) para todas las fotos de vinos. Las 149 fotos (156 vinos; algunas magnums comparten foto) se han
 * recortado (botella sin fondo) y compuesto con el mismo código del panel
 * (`composicionVino.ts`, tema «crema»), y van en `public/fotos-vinos/`: las sirve
 * la propia web; la base de datos y Storage no cambian (las fotos doradas y
 * negras siguen ahí, por si hay que volver).
 *
 * Cada entrada es el fichero de Storage (`vinos/<fichero>`) del que salió la foto
 * nueva → [id del vino, `?t=` de entonces (0 si no lo traía)]. Si el panel sube
 * después otra foto para ese vino (cambia el fichero o crece el `?t=`), manda la
 * nueva: esta tabla no la tapa. Las fotos nuevas del panel ya salen en crema.
 */

/** Carpeta de `public/` con las fotos en crema. */
export const RUTA_FOTOS_VINOS_CREMA = "/fotos-vinos/";

const FONDO_CREMA: Readonly<Record<string, readonly [id: string, t: number]>> = {
  "75c5ea1e-b4df-4d41-82d1-3bfade5950c6-carta-webp.webp": ["56b33d30-e029-4208-b06d-2c5b47762240", 1793645288182], // 912 de Altitud 2023
  "e4f95b3e-ee28-4dec-9feb-a61c0d706394-carta.webp": ["e4f95b3e-ee28-4dec-9feb-a61c0d706394", 0], // A Coroa 200 Cestos Godello 2022
  "8c1c87f9-502f-4d14-b1d9-8c35ff58b640-carta-webp.webp": ["5bcf2f8f-f152-41f7-b583-45614728e928", 1793645288182], // Aalto 2021
  "43187593-0677-4f4b-9583-a3838dabd7f2-carta.webp": ["43187593-0677-4f4b-9583-a3838dabd7f2", 0], // Aalto PS 2022
  "7c0b8dec-10fd-4aa6-b631-df9a4418d78c-carta-webp.webp": ["0b790f1a-03da-4f83-9c24-a6f0ab600b5a", 1793645288182], // Aaltos Blanco 2023
  "63ddcacc-e6ad-4bed-87d3-86a477e92ae2-carta-webp.webp": ["38d76f0d-7757-4f7f-bc84-05de04a3dbbc", 1793645288182], // Abadía Retuerta Pago Garduña 2019
  "0e196a44-8265-4a97-b8f2-f5ac472d6b66-carta-webp.webp": ["2749a417-cfcf-4195-b747-85ac1c7f2c56", 1793645288182], // Abadía Retuerta Pago Negralada 2018
  "3cee0dcf-d2c5-49c0-a24c-0ca4959e5b76-carta-webp.webp": ["6cce52a0-2fc7-48d3-8801-29ea2073e3b2", 1793645288182], // Abadía Retuerta Selección Especial 2019
  "7c85ca58-a128-4cff-8074-0de4f1931f26-carta-webp.webp": ["701d9b3a-35c2-43a5-a613-b041886538a5", 1793645288182], // Alión 2020
  "a3a4125e-2fec-4139-a6e8-da1184ed1b06-carta-webp.webp": ["4763a3d1-6e66-4dc5-9101-649690958baf", 1793645288182], // Artadi Valdeginés 2022
  "b0165d83-ba51-4729-b1ab-06ac05502c57-carta-webp.webp": ["aee0f9a6-4587-4690-b8a0-d188c1e4f736", 1793645288182], // Arzuaga 2022
  "d62a003b-049a-452e-a31d-05705e1f6393-carta-webp.webp": ["4171e534-9b36-400f-8304-925460ed3a89", 1793645288182], // Arzuaga Gran Reserva 2018
  "34b93196-86d9-49f1-9ea4-86a1c7d6c8ad-carta-webp.webp": ["57cf57dc-6ce5-4407-adbb-d3d337bf1544", 1793645288182], // Ausàs Interpretación 2018
  "6d6c60ab-9b61-457e-8492-7fe13c7d726e-carta-webp.webp": ["7962c4ca-25aa-4500-92d4-4c4b038fa269", 1793645288182], // Bahía de Dénia 2024
  "cf09d5e7-4a39-4e29-9a9e-3a0b60e88482-carta-webp.webp": ["53671e64-4ef1-4264-875d-e66b106018c4", 1793645288182], // Balbás Ancestral 2020
  "c542f87a-4df4-4a4f-9d86-e7f921c04a97-carta.webp": ["c542f87a-4df4-4a4f-9d86-e7f921c04a97", 0], // Balbás La Retama
  "5afae865-b064-420c-9804-11fa4104e0f7-carta-webp.webp": ["500e4fef-6610-4f7e-8125-d9e22c4b6045", 1793645288182], // Belondrade y Lurton 2022
  "1214516e-edd2-4323-a044-12892572deb3-carta.webp": ["1214516e-edd2-4323-a044-12892572deb3", 0], // Bermejos (Lanzarote) 2025
  "347bfb5b-3f16-49b1-a4c8-01652662f067-carta.webp": ["347bfb5b-3f16-49b1-a4c8-01652662f067", 0], // Bobal Rosado Dulce
  "a9f509c6-13e3-4317-9e69-7249729fc782-carta-webp.webp": ["8b2d10a2-c778-4233-980d-ebb94db71ce4", 1793645288182], // Bosque de Matasnos 2022
  "44f20e6c-e867-42c6-91dc-68d3668890c1-carta-webp.webp": ["5e6d042a-481d-4611-8ec0-1df456142d56", 1793645288182], // Briego Tiempo Crianza
  "117a840e-1d1d-40e6-97d9-74f673ad5950-carta.webp": ["117a840e-1d1d-40e6-97d9-74f673ad5950", 0], // Brión Cepas Vellas
  "098487ee-9911-4da3-9ea0-d689f353ef08-carta-webp.webp": ["6890926d-575c-4919-a807-61ae2698b208", 1793645288182], // Calados de Puntido Tempranillo 2015
  "432011dc-a610-4002-9f30-deffe4f6cf98-carta-webp.webp": ["540c1075-8c8e-4a70-9fe7-d499b293741d", 1793645288182], // Carraovejas 2023 (Magnum)
  "474b23ff-1c6e-4f6d-b25c-736e0640525d-carta.webp": ["474b23ff-1c6e-4f6d-b25c-736e0640525d", 0], // Carraovejas Cuesta de las Liebres 2019
  "cf7ae48d-41d0-4940-9e7c-58a782b080ee-carta-webp.webp": ["bf7a0cc1-9eaa-46b5-8c32-4fa4bca55cf1", 1793645288182], // Carraovejas El Anejón 2018
  "a28dfc24-bcb4-4d27-85b5-e3294cdb1156-carta-webp.webp": ["be27e31f-e91c-4936-a0cd-a2fdd6576fc1", 1793645288182], // Casal de Armán
  "86aeaa2e-ecac-4910-becd-16a1f307a9d5-carta.webp": ["86aeaa2e-ecac-4910-becd-16a1f307a9d5", 0], // Casar de Burbia El Castañal (Grano a Grano, Valdaiga) 2023
  "b35a3f63-564d-40fa-8d08-cb6f183cd31f-carta-webp.webp": ["63f6d239-6451-4200-aa3b-8f6136bd642f", 1793645288182], // Casar de Burbia Hombros Mencía 2020
  "085c65e7-9d9f-4519-b286-f1fcc9dcecc7-carta-webp.webp": ["14b4f8e8-7a0f-486c-a802-9de69c785b53", 1793645288182], // Castillo de Peñafiel Vendimia Seleccionada
  "6d9f986f-b515-45fe-a8c8-bb37d331f801-carta-webp.webp": ["ec7978fd-a0e0-4168-86bc-4b80b46fd6cf", 1793645288182], // Castillo de Ygay Gran Reserva 2012
  "6f22ff30-f4cb-4da8-b7ea-e24dd429d83d-carta-webp.webp": ["1fef2647-9bd7-452a-a0f3-cc73acc09912", 1793645288182], // Cerro del Buey
  "f28b642f-3ad6-4096-ab56-ba1536db1e76-carta-webp.webp": ["7477d8f5-3c41-45a9-8bd0-77247ef2aeca", 1793645288182], // Clio 2023
  "11b8e3bd-6eac-404c-ae2b-5fb84c21556d-carta.webp": ["11b8e3bd-6eac-404c-ae2b-5fb84c21556d", 0], // Clos du Ciel
  "12dfe941-3b12-4ba6-9ad4-f7b4433e1db3-touza.webp": ["12dfe941-3b12-4ba6-9ad4-f7b4433e1db3", 1795636478859], // Collet Brut
  "7c8df937-0938-4ce4-b35d-c2cbc20f9fc6-touza.webp": ["7c8df937-0938-4ce4-b35d-c2cbc20f9fc6", 1795636498579], // Collet Rosé
  "ad758f64-833b-482d-a0e1-5756b7f9c7d5-carta-webp.webp": ["435c2b95-e7b7-42e7-9314-11d38d082f3f", 1793645288182], // Conde de los Andes 2019
  "4ed4a6e2-df44-4dce-bb97-6dc23afef197-carta-webp.webp": ["6a288d00-087a-428e-96ec-af801ba1fcb3", 1793645288182], // Corullón 2023
  "37f58164-5032-4fda-afbd-122c18c6f961-carta-jpg.webp": ["37f58164-5032-4fda-afbd-122c18c6f961", 1796410461216], // Cruz de Alba Fuentelun Reserva 2019
  "aeafff17-bd1d-4edd-8d48-948e29b94f5e-touza.webp": ["aeafff17-bd1d-4edd-8d48-948e29b94f5e", 1795636505073], // Crémant de Chanceny Brut Rosé
  "1d2c19d4-9d36-4531-ad0a-4824109b43de-touza.webp": ["1d2c19d4-9d36-4531-ad0a-4824109b43de", 1795636482851], // Dom Pérignon Plénitude 2 (2002)
  "5f98d412-135b-4f0d-979e-ba7c41162781-touza.webp": ["5f98d412-135b-4f0d-979e-ba7c41162781", 1795636493140], // Dom Pérignon Rosé Vintage 2005
  "246cd25d-cf75-4eca-b2cb-72d5b5f6fb06-touza.webp": ["246cd25d-cf75-4eca-b2cb-72d5b5f6fb06", 1795636483922], // Dom Pérignon Vintage 2013
  "ca8a034a-a3bb-46f0-a321-0ac409477d6f-carta-webp.webp": ["b550e328-7b1b-4e5b-8442-1d8b5161e771", 1793645288182], // Dominio de Calogía 2020
  "1774c528-28b9-49de-b6aa-9cc6c03d8a55-carta-webp.webp": ["c845e388-6954-4b1f-b5dc-36064f06043f", 1793645288182], // Dominio de Calogía 2020 (Magnum)
  "dd40358e-5fb9-4205-bdef-735f62d8f389-carta-webp.webp": ["c46d83de-a368-4378-877d-58606d1a8219", 1793645288182], // Dominio de Calogía Cuvée S 2020
  "fb58b4e8-3f9f-48b4-a657-e8113512289a-carta-webp.webp": ["d9803ec6-fff8-4ea8-a6d6-04d04da64404", 1793645288182], // Dominio de Calogía Doble M 2020
  "8bf792d6-0fa3-4422-b46a-f4fe9b4af135-carta-webp.webp": ["27696aa0-c54f-4baa-a65a-cd0442de84bb", 1793645288182], // Dominio del Pidio 2021
  "fc890abb-cdf7-425d-9cf3-5cd540ce57aa-carta-webp.webp": ["a62be9fe-cea2-49d1-9dcf-b0a988510afd", 1793645288182], // Dominio del Águila Reserva 2020
  "3e91915f-5610-4041-a328-d7f3fdc7637c-carta-webp.webp": ["f9adda4e-cde2-4cc4-a660-d0e9f5f4dd2c", 1793645288182], // Eduardo Peña
  "b246b191-e5be-45d5-9a1a-74f8dd6a0c8c-carta-webp.webp": ["5a6e9fa1-4a16-48e9-9201-0c9452ac35ba", 1793645288182], // El Canto de la Alondra 2022
  "133e34f0-1f15-4012-b236-fb4da1928b6c-carta-webp.webp": ["fddf1981-ac0e-406f-9172-536b92f79a19", 1793645288182], // El Corral de Taruguín 2018
  "d042130b-7c4a-457c-b6cd-90a09876c0ad-carta-webp.webp": ["71df1c08-defa-415c-861f-9daa4fb54762", 1793645288182], // El Nido 2023
  "9d21dc0b-f435-40b9-bfd8-6da7afe94c79-carta.webp": ["9d21dc0b-f435-40b9-bfd8-6da7afe94c79", 0], // El Perro Verde Selección Especial
  "d65dcbd3-4a7a-402e-80b4-a79b562714c8-carta.webp": ["d65dcbd3-4a7a-402e-80b4-a79b562714c8", 0], // El Sequé 2022
  "1a605094-5d22-41a2-b218-6cd57cb2e5b9-carta-webp.webp": ["a21f8826-79e1-4662-9d9a-a0ac445a2e11", 1793645288182], // Fefiñanes 2024
  "c447ae5b-2fb8-4aea-8cec-7c1a13cd89d2-carta-webp.webp": ["40c9babc-0929-46b8-a98d-6ba4416fa2bc", 1793645288182], // Figuero Tinus
  "c967697b-7193-4281-ac2c-f503e4cd1aee-carta-webp.webp": ["52eefbc4-b1e4-490a-872d-80647b067f6a", 1793645288182], // Finca Dofí 2017
  "00f43a45-f65d-40fa-bdf9-b104e5eeb554-carta-webp.webp": ["068f7c8f-4402-45db-9423-cc60884f153c", 1793645288182], // Finca el Bosque 2021
  "bd1c1562-4b7a-4cf1-a0d6-75efde14f5ab-carta-jpg.jpg": ["bd1c1562-4b7a-4cf1-a0d6-75efde14f5ab", 1795695847077], // Finca las Dueñas Francisco Barona 2022
  "140d6263-e88b-4616-a237-92ac403c0c2c-carta-jpg.webp": ["140d6263-e88b-4616-a237-92ac403c0c2c", 1793731334313], // Finca Rodma Avizor 2021
  "0013039b-3644-4d32-af9c-6cfe894439b7-carta-webp.webp": ["82a51e05-5a64-47cc-92eb-b0fba170310c", 1793645288182], // Flor de Pingus 2023
  "117af5f9-f613-4186-8efa-9a51af1c9651-touza.webp": ["117af5f9-f613-4186-8efa-9a51af1c9651", 1795636477707], // G.H. Martel Blanc de Blancs
  "068223af-6913-43df-8781-eb7cd46b1705-touza.webp": ["068223af-6913-43df-8781-eb7cd46b1705", 1795636471041], // G.H. Martel Premier Cru
  "52af6943-a587-4c05-bba7-e25d62c796c8-touza.webp": ["52af6943-a587-4c05-bba7-e25d62c796c8", 1795636490928], // G.H. Martel Prestige Brut
  "64759009-eba7-4bf3-aa8d-47c257dbb4c5-touza.webp": ["64759009-eba7-4bf3-aa8d-47c257dbb4c5", 1795636494262], // G.H. Martel Rosé Brut 75 cl
  "c9d7c2f5-35a1-4d1e-a6b7-80c926b94569-carta.webp": ["c9d7c2f5-35a1-4d1e-a6b7-80c926b94569", 0], // Gerardo Méndez Cepas Vellas Albariño do Ferreiro 2023
  "430ee340-0d46-4634-86e0-d653b82aefd0-carta-webp.webp": ["b0d47317-673b-4cb2-a787-48081719ba9e", 1793645288182], // Gran Reserva 904 (La Rioja Alta) 2015
  "7aa143d8-8df4-4328-b6e2-d09844b3c714-carta-webp.webp": ["99ce9d00-fca8-4dba-ab27-9d8426520b38", 1793645288182], // José Pariente Sauvignon Blanc 2022 (Magnum)
  "f43a9047-8bf8-4cc4-8816-46c8e9a8d785-carta-webp.webp": ["e42cea58-6547-42d5-9582-77f6e5f3d9ca", 1793645288182], // Juan Gil Nácar
  "43b2eb7f-9dd5-4270-9259-d66b0f2a651a-touza.webp": ["43b2eb7f-9dd5-4270-9259-d66b0f2a651a", 1795636486303], // Krug Grande Cuvée 170ème Édition
  "24670200-0071-4fd1-bc5b-9cbce3f8e6dc-carta-webp.webp": ["b54dca1f-4030-4af3-94c4-733806de0b7d", 1793645288182], // L. Beyer Gewurz Comtes d'Eguisheim 2009
  "dda98445-1106-466c-8020-6f9ca1c49cf5-touza.webp": ["dda98445-1106-466c-8020-6f9ca1c49cf5", 1795636512355], // L. Roederer Brut Vintage Rosé 2012 (Magnum)
  "abe8371f-60c9-45ca-8218-de51d04074ff-touza.webp": ["abe8371f-60c9-45ca-8218-de51d04074ff", 1795636503010], // L. Roederer Brut Vintage Rosé 2015
  "d2663b49-8a8b-478b-b55a-da292c026df0-touza.webp": ["d2663b49-8a8b-478b-b55a-da292c026df0", 1795636511196], // L. Roederer Collection 243
  "465516c9-e18b-40d7-b94b-e0467d9931bf-carta.webp": ["465516c9-e18b-40d7-b94b-e0467d9931bf", 0], // La Nieta 2024
  "b5f9162f-a902-4b51-b52c-e85e226687d6-carta-webp.webp": ["345729aa-0a2e-464a-bca8-05409784f668", 1793645288182], // La Rioja Alta Gran Reserva 890 2010
  "7506574d-fd0f-42c4-9c5f-6735abeb322e-carta-webp.webp": ["3cc18639-ab51-49b4-93b2-695edde103ed", 1793645288182], // Lagar de Cervera 2024
  "4a5bf9d9-d33e-4c58-bc1c-06eff214824f-touza.webp": ["4a5bf9d9-d33e-4c58-bc1c-06eff214824f", 1795636488614], // Laurent‑Perrier Alexandra Rosé 2004
  "649ee78a-0e9e-4721-9868-01ac6ce89927-touza.webp": ["649ee78a-0e9e-4721-9868-01ac6ce89927", 1795636495313], // Laurent‑Perrier Grand Siècle
  "7868ec03-9e7e-4d32-8e54-92d55964824a-touza.webp": ["7868ec03-9e7e-4d32-8e54-92d55964824a", 1795636496327], // Laurent‑Perrier La Cuvée
  "bbe44e79-bab7-4050-8fd8-55d721ee782a-touza.webp": ["bbe44e79-bab7-4050-8fd8-55d721ee782a", 1795636508384], // Laurent‑Perrier Magnum
  "30cc8620-1c38-47fe-9204-b2ac7eb8eaa8-touza.webp": ["30cc8620-1c38-47fe-9204-b2ac7eb8eaa8", 1795636485154], // Laurent‑Perrier Millésimé 2015
  "b4536fd4-befe-4eb7-abba-4c56431d5da2-touza.webp": ["b4536fd4-befe-4eb7-abba-4c56431d5da2", 1795636506214], // Laurent‑Perrier Rosé
  "17783f91-d738-4c0c-8a41-c804691f37d8-touza.webp": ["17783f91-d738-4c0c-8a41-c804691f37d8", 1795636480442], // Laurent‑Perrier Rosé Magnum
  "c4774b34-0897-415c-b2c5-4b3cc2cf7e3e-touza.webp": ["c4774b34-0897-415c-b2c5-4b3cc2cf7e3e", 1795636509955], // Laurent‑Perrier Ultra Brut
  "2baeb59a-47cb-4fa4-b292-ee0dc24061dc-carta-jpg.webp": ["2baeb59a-47cb-4fa4-b292-ee0dc24061dc", 1796410719099], // Lindeiros Albariño 2022
  "2b44073b-e0fb-431a-a44e-d7a8ab371e09-carta-webp.webp": ["4d59ef4a-d7b3-45d3-af5a-54f67618f613", 1793645288182], // Louis Latour Chablis La Chanfleure 2024
  "b843d3c0-326e-489f-82b9-d9f42938521a-touza.webp": ["b843d3c0-326e-489f-82b9-d9f42938521a", 1795636507273], // Louis Martin Grand Cru
  "1ba17862-47bb-418f-8743-94bdbaf39ffb-touza.webp": ["1ba17862-47bb-418f-8743-94bdbaf39ffb", 1795636481834], // Louis Martin Rosé Grand Cru
  "589fe171-e7f6-4f1c-8179-549d553e69f0-touza.webp": ["589fe171-e7f6-4f1c-8179-549d553e69f0", 1795636492112], // Louis Roederer Cristal
  "8c9f54b8-fd80-49be-8db4-47c0af46c7e2-carta-webp.webp": ["d221cd09-be3e-485a-881b-1f14f41ebcef", 1793645288182], // Louro do Bolo
  "5b8e3bb3-ba9d-4369-8381-c9a49b60fd44-carta.webp": ["5b8e3bb3-ba9d-4369-8381-c9a49b60fd44", 0], // Léon Beyer Gewurztraminer 2021
  "e320b4cc-ac34-43fa-bf1a-fc42ba40a809-carta-jpg.webp": ["e320b4cc-ac34-43fa-bf1a-fc42ba40a809", 1796410649390], // Límite Norte Reserva 2021
  "6e243195-39f2-45a4-a094-17d75f060ac3-carta-webp.webp": ["b92c7303-2518-49d3-9d5c-c4a8c3035d0d", 1793645288182], // Macán 2020
  "a147371e-07a3-4f40-ad0e-f7edd6614da5-carta-webp.webp": ["db3a2a1c-861e-4ca2-aaf6-4dba66d3cdb6", 1793645288182], // Macán Clásico 2020
  "c258171c-59d9-4137-92e4-197a67dcf45c-carta-webp.webp": ["0aeba489-b6d1-4d25-884f-dee60eba581b", 1793645288182], // Marqués de Riscal 150 Aniversario 2017
  "d6368f8b-8fe4-4c0b-bc00-5dd9a9dea26e-carta-webp.webp": ["8a70d0ed-39df-4f42-86b7-55c74c84872b", 1793645288182], // Marqués de Riscal Barón de Chirel 2020
  "031d4e57-fdea-49d8-a606-a61234730508-carta-webp.webp": ["0bf32fa1-51aa-45af-9882-a11fc391b509", 1793645288182], // Martelo 2019
  "c76ee889-5455-4ae2-a48d-00246d622ecd-carta-webp.webp": ["2caabdff-987d-4b46-9005-64c8536d8334", 1793645288182], // Mauro 2023
  "4b111dd2-a09c-458a-9885-23638c072dcb-carta.webp": ["4b111dd2-a09c-458a-9885-23638c072dcb", 0], // Mein (Castes Brancas) 2024
  "cead2cd8-2c8c-417a-839a-8b4def15f16d-carta-webp.webp": ["025139c6-042e-472b-9f3f-3e368c2012d0", 1793645288182], // Milsetentayseis La Peña Rosado (Magnum)
  "7bd2fba7-244e-497c-b9f0-311dc36ec973-touza.webp": ["7bd2fba7-244e-497c-b9f0-311dc36ec973", 1795636497308], // Moët & Chandon Grand Vintage 2015
  "46f035f1-b2ca-4a69-b607-1806a93c6e8b-touza.webp": ["46f035f1-b2ca-4a69-b607-1806a93c6e8b", 1795636487494], // Moët Grand Vintage Rosé 2015
  "49264a1b-b35a-421c-8bee-a74ba010cd6d-carta-webp.webp": ["f04c83eb-6f74-4cce-bb74-46b4c2a6155d", 1793645288182], // Otazu (Chardonnay) 2024
  "b0aeeefb-c96e-4388-aae5-d755080ef1e6-carta-webp.webp": ["cb629ad3-5ea7-4498-8511-e38c0ff0b21d", 1793645288182], // Otazu Altar 2013
  "228755df-07d7-47fb-9890-2eeabb896f67-carta-webp.webp": ["9c360d96-9ff9-48dc-b2f8-de5694acb00f", 1793645288182], // Otazu Premium Cuvée 2021
  "886865b9-283c-42b2-b76a-44bb23d246a1-carta-webp.webp": ["0e14f46c-85fb-4f93-9890-ca8e7e15e869", 1793645288182], // Otazu Rosado 2024
  "86850a57-53f5-4b59-b0f6-9e7bdb82a42f-carta.webp": ["86850a57-53f5-4b59-b0f6-9e7bdb82a42f", 0], // Ou Steen 2022
  "807b3e57-b7ad-49ed-8d2c-e16f6e986647-carta-jpg.jpg": ["807b3e57-b7ad-49ed-8d2c-e16f6e986647", 1795696020959], // Pago de Cirsus La A
  "ffa5baf6-fef6-472d-8315-9f486e470f2f-carta-webp.webp": ["3a443d48-c2b1-4d4b-ba0e-01ef3652caa4", 1793645288182], // Pago de los Capellanes Crianza 2022
  "4a02642f-e90f-4527-9134-7c5f59cf76be-carta-webp.webp": ["e895f569-8a83-4f1d-ab48-03f86a4d9c6b", 1793645288182], // Pago de los Capellanes Crianza 2022 (Magnum)
  "e1d7b4b1-fb3f-4e8c-b177-6579515bf054-carta-webp.webp": ["af54c80e-f17e-4050-ab03-205cdccd8aed", 1793645288182], // Pago de Otazu Chardonnay 2020
  "ef8be90f-d38e-4928-bdd7-f9841566301b-carta-webp.webp": ["dc67ee11-502b-4b43-8486-ef5ef848af46", 1793645288182], // Pago Santa Cruz 2021
  "127c09bb-1526-4e72-8b42-8494ebee93e6-carta-webp.webp": ["813c4abb-4371-4dad-bc45-9360cf262e59", 1793645288182], // Pazo Barrantes 2020
  "ca671f8b-6549-4e43-807e-78c7d7ac61e9-carta.webp": ["ca671f8b-6549-4e43-807e-78c7d7ac61e9", 0], // Pazo de Rubianes
  "30df5532-9a6e-4f04-b495-4c5a80a6e22a-carta.webp": ["30df5532-9a6e-4f04-b495-4c5a80a6e22a", 0], // Pazo Señorans Albariño 2025
  "82498517-d35e-408d-8817-a1ea8817849e-carta.webp": ["82498517-d35e-408d-8817-a1ea8817849e", 0], // Pazo Señorans Albariño Selección de Añada 2015
  "9c57b369-de32-4350-a3e6-08ba59cb69d7-carta-webp.webp": ["73692683-1da9-4d0c-9475-2e8c9122fbcd", 1793645288182], // Pazo Vedoira Camelia
  "a265eca9-c0e6-44f4-8e6c-9d210bdeb284-touza.webp": ["a265eca9-c0e6-44f4-8e6c-9d210bdeb284", 1795636500824], // Philippe Gonet Rosé
  "4df94a34-d5fd-4764-af41-612f58a7c46b-touza.webp": ["4df94a34-d5fd-4764-af41-612f58a7c46b", 1795636489695], // Philippe Gonet Signature
  "aac5aa93-eaa1-4f8c-9dc7-29acf7d5b344-touza.webp": ["aac5aa93-eaa1-4f8c-9dc7-29acf7d5b344", 1795636502060], // Philippe Gonet Signature (Magnum)
  "bb403fa2-b665-4bcc-9aa9-bcda930466f4-carta-webp.webp": ["2e6a2e86-db54-4f26-937c-77f7f0708fac", 1793645288182], // Pingus 2023
  "87b17adb-c4bc-4b1a-a5d7-0665e4f118a0-touza.webp": ["87b17adb-c4bc-4b1a-a5d7-0665e4f118a0", 1795636499600], // Piper‑Heidsieck
  "02c844fb-d0b9-4379-9736-33019a5b5457-touza.webp": ["02c844fb-d0b9-4379-9736-33019a5b5457", 1795636468989], // Piper‑Heidsieck Rosado
  "02bd5119-712d-4f1a-a33b-bcc4c243f4ec-carta-webp.webp": ["c9903817-6d30-4d69-a96f-0cdc8bbf8495", 1793645288182], // PSI 2021 (Magnum)
  "5980e6fe-fc5b-48c5-aff9-eacc44b665ea-carta-webp.webp": ["e59baae8-5310-4264-80f0-31bb3f1e7bfb", 1793645288182], // PSI 2023
  "f2999e65-ebf4-46b2-a80e-609133a1fe90-carta-webp.webp": ["b0e1e435-ce02-4a0d-97f8-88ccaf480acc", 1793645288182], // Quiñón de Valmira
  "b0d505fe-4988-4e5d-a0df-cf6c061842cc-carta-jpg.webp": ["b0d505fe-4988-4e5d-a0df-cf6c061842cc", 1793735057404], // Quiñón de Valmira 2023
  "990b8f11-5277-420e-a6f8-4d5e9c9c7bf3-carta-webp.webp": ["0f8279dc-0f3e-4c68-9309-0cd029c39241", 1793645288182], // Qué Bonito Cacareaba 2021
  "2253d847-91c6-4c74-98ba-fb5286989600-carta.webp": ["2253d847-91c6-4c74-98ba-fb5286989600", 0], // Rafael Palacios As Sortes 2024
  "f6918190-2c62-4477-aa4e-a1ef75dd2d57-carta-jpg.jpg": ["f6918190-2c62-4477-aa4e-a1ef75dd2d57", 1795695590878], // Remírez de Ganuza Reserva 2018
  "2d41a5b8-d2aa-4ee5-979a-919801f98b6f-carta-webp.webp": ["ff35c279-bddb-49c5-800a-1b3f47ded052", 1793645288182], // Riscal XR 2021
  "0bc74b8b-a40b-42ca-b892-976b5bfd5dc8-touza.webp": ["0bc74b8b-a40b-42ca-b892-976b5bfd5dc8", 1795636472701], // Ruinart Blanc de Blancs
  "0f7a209a-a794-449e-a9e1-ae882fc6053d-touza.webp": ["0f7a209a-a794-449e-a9e1-ae882fc6053d", 1795636474942], // Ruinart Brut
  "10be6613-ada0-4f56-9040-397322dab14e-touza.webp": ["10be6613-ada0-4f56-9040-397322dab14e", 1795636476425], // Ruinart Rosé
  "3f653643-ff18-41ef-bb29-ba8c1baef15b-carta-webp.webp": ["f6a51933-16bb-4056-bfe6-71ac2f6b92e7", 1793645288182], // San Vicente 2022
  "641e380a-e491-4bd3-b3e4-f95d247d2066-carta-webp.webp": ["4f2bdba3-9850-4a7d-aa56-fb406a2f3424", 1793645288182], // Sierra Cantabria Colección Privada 2021
  "9484e051-cbab-432a-a084-b356ddb6271b-carta-webp.webp": ["06bf9660-61b1-48ae-8032-5cbaf982d894", 1793645288182], // Tomás Postigo 2022
  "8f3e9361-0d49-43ff-9400-726bdc22bc83-carta-webp.webp": ["8cfcfafc-fcef-4ba5-ac7f-f5fcc850c23e", 1793645288182], // Tomás Postigo 2022 (Magnum)
  "3bc37507-dd3d-4400-9364-717e4384583e-carta-webp.webp": ["de8f93b9-5ad5-4097-8878-3e1357340d5a", 1793645288182], // Tomás Postigo 5º Año 2020
  "c79367f8-530e-4122-b533-28f55aa131a5-carta-jpg.webp": ["c79367f8-530e-4122-b533-28f55aa131a5", 1795692561787], // Valderiz Tomás Esteban 2018
  "0aa23dbd-d6a4-47a8-81e7-09ce1f8ce053-carta-webp.webp": ["64a0b92a-2903-406c-bee5-4ee40a0333f3", 1793645288182], // Vega Sicilia Valbuena 2018
  "647ce981-edef-4ea3-899b-f0fc0401db39-carta-webp.webp": ["bee12e20-f39c-4941-bf06-3d41802d06c2", 1793645288182], // Vega Sicilia Valbuena 2019
  "4a97d48b-f685-4155-b5eb-517f09dbb850-carta-webp.webp": ["d9739ae1-244c-44d1-98e4-8c80fde44a5d", 1793645288182], // Victorino 2023
  "1afe9a7d-c4c1-4dea-9d52-c6df8cd13f08-carta.webp": ["1afe9a7d-c4c1-4dea-9d52-c6df8cd13f08", 0], // Viña Arana 2017
  "e3bd1100-aef1-44e6-a246-9b31e83ffda3-carta-webp.webp": ["75bb1e5e-ae7d-4ded-bf22-878858e00355", 1793645288182], // Áster El Espino 2020
  "7ff4989d-a8bf-4e56-82ff-175912c4581b-carta-webp.webp": ["93aa5d5f-97de-494a-9266-4bcf9bc07b74", 1793645288182], // Áster El Otero 2018
  "1fa1d0d4-0caf-495a-a80f-6572b4e56a3d-carta-webp.webp": ["a8b39469-df9b-41bd-89a5-4b9c56c95775", 1793645288182], // Único Reserva Especial
};

const RE_FICHERO_VINO = /(?:^|\/)vinos\/([^/?#]+)(?:\?([^#]*))?/;

/**
 * La foto que hay que enseñar para la `imagen_url` (ya resuelta o no) de un vino:
 * la versión en crema si la hay y es la misma foto; si no, la misma URL.
 */
export function fotoVinoConFondoCrema<V extends string | null | undefined>(url: V): V | string {
  if (!url) return url;
  const m = RE_FICHERO_VINO.exec(url.trim());
  if (!m) return url;
  const entrada = FONDO_CREMA[m[1]];
  if (!entrada) return url;
  const valor = m[2] ? new URLSearchParams(m[2]).get("t") : null;
  const t = valor === null ? NaN : Number(valor);
  if (Number.isFinite(t) && t > entrada[1]) return url;
  return `${RUTA_FOTOS_VINOS_CREMA}${entrada[0]}-carta.webp`;
}
