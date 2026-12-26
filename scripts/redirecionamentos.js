// Links antigos de compêndio -> endereço novo (reorganização da 2.4.0).
// Fichas, diários e macros feitos antes guardam links para compêndios que não existem mais.
// O Foundry lê CONFIG.compendium.uuidRedirects ao abrir o mundo; por isso isto roda no "init".
// O npm run check confere se cada id abaixo ainda existe no pack de destino.

const MODULO = "biblioteca-de-arton";

/** Compêndios que mudaram inteiros: nome antigo -> nome novo. */
export const PACKS_RENOMEADOS = {
  "jornadas-heroicas": "aventuras",
  "so-aventuras": "aventuras"
};

/** Itens do antigo compêndio "distincoes": pack de destino -> ids. */
export const DISTINCOES = {
  "aventuras": `
    0DWrZa30df4ReJ8I 0dz0Dc5eBpGalWHI 4yP2v9QhB4BovWTc 6xC2mRmlx48192OT 9f4GCzwsA1YJ0mBk 9fAkV5EZIdyeB4O2
    BWAFiRQB0oy3yl9N Bda0vCVBsGOHjN5e ErgVOH63ZPVM4B7T FyLPAHO0EysjGPoq WqKkqDGgxGktNAtI Z913Lrbk352PwU04
    aZuUnjRjapngdRgW bCb0miEWEt6LFBLB fpTWPZjSzVAFA3WS hX7xy9rdj1hoAvDl o1a0kFsLh8w4lchI ryyzjqkVcbXHbuLb
    tNhelmpZPUR8U0Li tyHmeTetndeZaUUX
  `,
  "deuses-de-arton": `
    00wg2NDUJg68YciB 0Kto30cTPWi0puIr 1bxswXGEU8SPTmBT 2Lw8zicVizBFGEBM 310qtmRgaxA6CVIV 3FngablHXNWpPYBX
    3l2M4gqsyXhZ00Vu 49fCKPKYmguLxZd3 4Larsa7k979a1gnY 4dUH0IBt5gbBCGfZ 56qtUIBLOojclQsV 5C60MDyg8pLL0Qps
    5N47O6TRJVxcIvSv 5Ogu1A3ajVZfCR9G 5vZI5Xoow4plgwfT 6axznRbTV3nQvoR9 6rgRUEmZP50H2gJO 76CktEb5qcRri0I0
    8Tjfprs7D4AVzQgO 8jFnW0sutVmPxBxd 8nAtS6Wsrwi3cx0r 8sHNI7CV3UsixcBt 8sJmIwuF5g2ZI4SL 942lW64nZ3JV0lJN
    974dYGuzEQAJuAxn 9UmfPTeiE8OKnHWZ 9jk1wzvPMy7iyKVh 9s3lYv7E3gGF0ore AJIkmv0zzSdrMZwp AbSmjoU88XWFS4cO
    AmulysHojYG1gzJt ArxkcOj5Fl7pPf3t B15QrsgauJNjVzLb BXsDPEFJrrHNd86e C8DrPCOfjYjg0kj9 CArOdjR7Bhhklxfw
    CDkmFboEtKq4mm9z D2nOpvEexWCfJ6a4 DdNjujdcJZxCnB7F Dr5Gpk0KrJeRJmKB DtdzG8rwlkfuvxZ0 E7jJu8dY9SoNSuO5
    EJhI0v02VEo3GhNx F4mUtrmPaqN19xFN F9WbaWFXXcbWcj21 FXW12VWYUfTWJ4OK FZopRCFJUJu6zBgc FfYYBoDBze4CmlbG
    FlJlREK10TblVohi G0Gz3kc65NPypeyt GQbncfA5ZJSaIkOb GW7RaOOR3DlJj9eF HEqozsxZV4Xi1nyN I8TTarHcWHogf5r0
    I8pZSCKuGVvcCocA IDDuTMWtf3T4V4V9 ItBWYigrOcGC1PhF JQY0jfv871fVS6Ei JT5oEDkCtOWnZzj8 JgSENL2nMCam6jqP
    JqnLVSg8MwjQjtL8 KGV5nlrJgBEO9PMm L3h2ctNGyS1e1o3K Lx9oKvDDyExq0ymX M2tDRu1z3uycGTKP MGmieAiw5qQvJCi2
    MGtlWWR7ecmRgvlW MLo32wR24RtmeeAN MNdChkZlKVtfzImv MYpVrsIeFWLRwlwZ MoNvMvOb5rkBw2c7 MyC6v3kWu9uMqT9s
    NVTkJF5AdD8BgAfe NuGROk52FGbDJPZF NzJfAeRuZP6IvWmg OVzNFWkyIy2RbVvs OZJkbtTyAXh5z4nb ObkM0D2c0LNQlIuk
    P0YNfxl5AmL27ZqC PAdsX0RNUxjaWisX PGU6OWUdHPYhuy4z PQG4TFFIlcF4J2WV Pd2ONyHlzyMfcmUZ Q4MxS9ilVQ9tfY2F
    Q8DRjUg5HHZyrfBL QH8ygYQnhqchv3qV QOhZJYdgXo6k3br6 QqHlUaxzhvxmXYyD RLoLM5R35EdGZhM7 RRL7OD10ZyBIffd6
    RdwOEDXytwSyS7to S1Lq2dPvAzMqwfIm S3vgcalxfg8RM9VA SMyJB5DDKvIZJ2EH SpBzTmBc0fqGxuCP T9O9CkpYwRXDhoUh
    TTtZkdHAavn7nd8n Taci9b0JGF5TMWjk TiZSt0iNmOFKFikv UEwkudAOC8IoR5Qr V1vmGpYdVUPC1kRe V9GwNcBudg9DZIUI
    Vrnzr2l0Nj5WPTQG WMfGrszCv6AzU5Hr WPK51TMXMU28GxZr WRvdOHA3MvDi4sb8 WXopkbDb49mcNLtN WapvJVsEyLdKvarp
    X1PMCo6tXBZzNboc XVZPN4a0SktNrQ9Z Xbn42o5NhGIndHbb XbtZWcotAkwXv4ne XnkJkOa1c8m8tXcV YI7UOzYyaInQtZpi
    Yknai8TcVH5he8Jr ZVUBnnPMFf3c5ES1 ZVUEaar4vxxQitiq ZmemI1EYOjSIMMuG Zs2NLd0Qdrx6rKrk aimtj2LvRJDFFs97
    b9fz5WBiiM3nbfM8 bGSvcbIzUehLTGi2 bHby46SNQYQ8vJl9 bHpxJ449rZLKC2ZI blbNOKHTgeX1entu brwsmr0NKRUVXRpd
    dFnTQAEeeUqOpp5m dKRFxBSNuIN8HSvW dMLCSJmdMOhOaCfk dRKuJPoBu4aXuNrS dVBSgOWDhWry0ws3 eXLS1dqDlojpGXqK
    f3Ix4pnsUadfX0T2 f9C8UDuCj7E3fQbW fGzulV3mliIowk1t fWAakIPzcWOTvHAq fic7pBkjkUZQllKN g0js60URwMIROLqo
    hC7fGa5uapAKEsC8 hJUhdLpcF1PImfzA hR9BT6S3roL8UfqY hensBirrotor0001 hexdf0yjnTpUIG6E hswNB4t4RYD5Oknk
    hzsg21mPcY6ZWl49 iXEkfM7o4PSrWIAM icSzUPCt88IsrnUz im3MCUzCcUEXGw82 jmZ98UXHbna2z03y jx3pFp5vU3ckt7BC
    k67mzKcyobXCMAlJ kILBT5wjtXw7dJEm koNUfqoFJx7WaVQs l3vrHJ40po4qHrWr lLM1u96T4YA3ldMe m6qVn5qJeUlGpKvO
    mX5DVfUVsKegKNnM o203PniplAmzYzDD oSDEwy9nb0OQIgCA ocEDGGDajLN5lpqD oyy5vNbtgUHyNMIK pCSPPjnY3Lbbuzf8
    pP25Lol2ajiJIsUA pdxgXEWyTpQvMM9s qEKea7brRDDIBxaa qme19V0ETVcUoPss qpq8K62GLQVzeJft rEjAlysY38tLUm7z
    ri62oXc6n6NmL5q0 rx8kdTPkMU10HyvZ s5hQHevx4Qu3DLX8 sRRTfaChgUWDwecV setXLuZs3KfwxbHi tJd7BaGYkThj8pRw
    tK3MN7DfQDr3HG2i tZrRwdPu1KEYcBW5 twBGU0IpezI9GVas uOnEpPZQxwCdB1pK v1cAqxTPj2llI8Yt v5MijtKABgXO1rLR
    vCD2kibfsg5HnjOO vMq2yFJB80qBNisQ vQhW3IYjJnkCMWON veP4xuDtOFMVS7gc vkVnAmR4gfbXMOGE wDnXbO4a9vmmqz8h
    wRRw2WCmGaHaSLE3 wo05CVeacflZoZw3 wxsBSUJUE16CHVz0 xm3yyTqD3P5JAkzF xnznb8DQxPFEl0i8 y3pnQeyMzVuaRen3
    y9xesxLVH1Sh1ZRh yCmvLXb3X9phWNnv ywbmgTqb0AvJGXrn z6GoPaQ91uF7M38v zCsLmN6WH1dM6k9S zpT1F007yKt4zLZQ
  `,
  "dragao-brasil": `
    076yFK1Jv2gIeIYQ 1DjjIOnWNP00iGkL 1po1b68hlMeHHfqd 2Nw0OTOusoSWr4O7 2QktxW51ObFiWEPW 31ZGvKR9XASsrqZt
    3DQhGp2x7yf2qdFO 3fXR1D0Jto1Q4iXU 3p9fl4JQJlPKIXTH 4dv3KoI2VcewCoR0 5H5rmlnYBAJC1MqE 5NX4aRwcHiMx2Zyx
    6929Dz15upbcQthB 6X0r3oLlXF6bKY0k 6xsZa5TyUW5d0rQs 9hTucnwZfZQj3EEu A47wN387T6mPuzWO ATIb0Lq3PDZrD6Ou
    AXLejuV1eXFQXfvw Ah2IQ30nMK2KqDZQ ArOyMrYDEYt5GtBX B4ffKSkLLCfKoPx3 B8sVDBjbtgcsedkA ChN7WOuA83xrMHHZ
    En3K4pJrfKDNbvPo EwHyeTMgnJ8X1R8r FTtVP2eq2oC9vZGj FryYXF05o5tNlwpJ HAM7sQnW71n1A0qO HQQKbrjsamh5d3na
    HuBsyT5GJ6nvF1lg HvhvQ7V1gynXTqB6 ItGg5vnFVYsQbP52 Iyo7o6eFcc6EL1bs J0LBenozUiiIfExW KCv7XbzP1uHaSk0O
    KIGXKiGf8h25jziR KLbr8jNAh5YSVXe2 KWiJJt2GDys80geW Kv8zvCqyIIQxG8vf L07l8lMbnlz8slKJ LknC6tRUVnIkIX5k
    MvsgdwaeGAf65Lyv NU69bBpPVVpQLiJq O7mamoMJpBZBnGxm PIeDrv2DYXoDML5Z PT48ccOxZo8oHXIh PfNDbRCHR0kmgrem
    PiId3PMq8ClmwtTg RVVd5MTkhvaelDK3 RkGAAilVaikT84Ds TAQiJdttWRIHKtrU TCHlW7UF1wjrw7rx TIjxpryFGFYdYPKY
    TT0cqxKvlCsvI2lc UgsMCwDK2rFxVNlr Wb7rDJHK6dBkaQgv WjAiJd9HoJA2BuJw WjVPRSpjGVMEsJbz XUgCSOTfRXmFaPdS
    YU3ov8c9vwA6xqPf ZJvIwoiP60ugWTDL aANcLqWgLbnyVwpL aGbtRLQrwvPIXC9n awNUXXLrlRZGByvB b96KIxOlJiF7x3SU
    bZu7U69yfg4tsi3y dHGZGlbwPqtJKEw3 fpMGvisZqy8AssHn g1aTZQ1JOGyDrYrQ hGR3FCK2Z9DYvykt iFJYV7YB9JNUjIM7
    iRoQIEGegbGFpAoB jfkiiKafiDCTUCQT k7coQDlWagojnN7T oslALyDsHzwUgzgy pojPETXsDcQzcGfX q5zCIMxiYzi8U757
    qmhbzQ8f5gOKd9NL sX7rLJk1KJtHMpo4 t3aNBUoklsXaAY8H teGTuGbBFnOlRXpP thuVkE8CLPFDKnwq txGOA4T3jI4ebpSV
    udUa1X54NiEVlKab vPAOqYiKP4ZTUJ1F vSVETMkaMgdFokgr vjtKTngtwEU6Yhnu xR3KqQ83nUDqzpJd zv8uLGqZJOGtwJK8
    zyRx7rH0KCNHmS53
  `,
  "herois-de-arton": `
    0CbnKoV1SJnrfoGi 0RIUzJdA2y8ciw60 1F2RT3UrQdOpUUO6 1StP7v0ryiDC36iN 1kmCeB0FaDbqWIBL 1sjHmm58znsO09EV
    2DqocXQXsasKWsXo 2HNiroFHTnvpTh02 2dBDBvOjLQ2T3Wff 2vMffYlvQbx6FMDY 2w7nrQpPzHWA1qrw 2znVinJGCgomD8RS
    32mxf37w1sAHhBBU 3MKpFsdMDQMpYI1Q 3Msa6dJ1tIEIcuIQ 3PT8NHjWyKzv9oyC 3RtpmMkr3NhLZ0hX 3cxQSLZVaaiZ2XSB
    3lYzuOTgWIjWyfOC 3ygjUW6hyup55EwB 44XBfuBWmVdCJ7GA 4FFrbtYiKe40DJOS 4HfSHWvcMlCaCjQG 4a3GNCijkXxYlilr
    4fGizP24kwD1F5uA 4jOIsUQE2HUNerMx 4kY2npPtnleAivo1 4yexoh1832x3b86f 524ahIT1JW29KNti 53NfPD0agHXcRprq
    56Fna1BvSXBmNamc 5TeAdWss16RjJ08L 66AHp2S5mUJuoT8n 6BoTI459BK7hLoGz 6C4MUGnDD1BaxNpT 6NzGu0DadCpc9AKd
    6Qh8HNciVO5sFFI4 6w8Y8LxRKICGBgQU 6wJNjgnHIFx1gOkd 73lpAmP3RjIbtleb 7CI7VkDSLla9GcCa 7I62vvilAI4akCBb
    7qo9jk7Rqtr79Haz 8SrfG1CZrpVTA6h2 8TztnTcs2SMCvDLY 8mECYysUFjSFFNvP 8mIv6EwlLtSX85QK 92018kZV4CwC7Lsk
    9IHbXF49yzHOGBmz 9bXAREeYbTyDGctd 9dK4RsfB044e3Jnf A5HNr8sdDHYmPkaM AJ2qFUjsyYQYQXRD ANZal7QcDNXb56XA
    B3y3m4F8gqdu5A1p B6dPn8ufNJ97qlDg BPo9Omk4O3bop5mT BWyoLe3iMNZRqaGw BuXN2C7zZV930L6S CKpYpDdb2Mntfn23
    CMLtGuSFLLjAyL8e CQWervlXOvZQydJh CtnqcRbCsp8vVhsh D1N6bnIoRCkMv93G D6AcrKVoMHolDPhE D8MNS0DElAdB6kyi
    DHxX4GPK6MKVd8Ye DUwlmpHiz8txhAW7 DdsTniEJNk1rE3HG Dg5BlbCKxJGailXV Dp9Iytsp7gnJ81Go E0nyu6o9tonYpRNX
    EFpp22zkHTVjwozI EJR4ZBjwlaODddBE EkIx1wXmqKrS83uq EvoXuzvOPdvbaPfe FDSp5PEZBxLgFpHW FGoOouvi2S9153aI
    FHYctIWnjPpGuZ4l FI2XoIwnCafwEu3J FRgJpaLidQsqJej5 GKpSOiUKQkCTOHQ3 GMAH4tdz3AQxxVkb Ge6TuVF40BoJPeuD
    H0mzLeHpiou6doIK HV0i35HFGXsKGOJQ HixDhWS2OuFmhdLE HmIiSV5jP95r40Oh I9UvpOt7a5TQqjJo IKg8qa0XV527hO8l
    JGqhnO45eSJGLTPe JwK8jlvwLtmMRTWg KZVyK62mZfxDy2on KoGK91TQtNI4898h LDSsacr5g6oSoa4c LiF461Zdkz04OGbV
    NDbWwImNepEiV2UC NGCssvCYufrSe7Yg NJ9oD88N5f4TWjBh NyLjB58UGQntngis O1fzQfn9MY3pkJSS OFREfdLYmCDOfdkQ
    OKie5isMqUdpIUZM OLPA5W2fmEY8p0t5 OOhC9ZcY3M9CN8mi OjjVHTCTlTcsr5WK OmkMrU5qjo2B9Zez OsYz3dawZHiUfD5X
    OvdVbJMFNE3xBpMD PAFFg3azqcZFJfXA PKz1uZccRvNvSmyd POzmuWI9kD5OBSTh PXNo7rs4aj8Jnhh2 PglnxbinG4bG8WcI
    PjqZGtjvZt2xi44s Q3YGFe398MUBsOGL Q6uXNIw5Vvhxbqn3 Q7rjjjC3dJQE9vem QLsyxYL1qKgTJVBk QTrV2e39tovT8glK
    QdszZ25bdjozuNIV QuKZu6KUUPsqtqKb RApSOoSWJXVfkLvI RLyaGEuR3bll3tX8 RVM5pl8cCGWWxQPy SHSzZpgiBRQFbhWd
    SaasSUJvscXTUXjo Sz2db1XIaBfnvkiH TQhECCkd6eGkzD1t Toq00LgUdyPYAFZT UQzdf6aYetmzLuP3 UYCQhrRK42pvFHEe
    V1BGgkeFlEDrqj7t V32wbcIk5RDzVdWv V3q4HUC44dVArANf V4d1ZnLeyzRdPxFb VXYb1aYEvwVecsvJ VpuWwuDf0utgWinW
    VyUlWlW6itfLUD1i VzdUgocCiCpV0xTw WJKs0ascPJmA3ojz WTDXOoAw4PfgF3lv X0iqiTx11kNyY5sc X8qrAJlBLW9gvzit
    Xu1ApC95PQiTOX3M Y2xZiYcksNiLFFSd YHwqAHvbHoTe8YYz YXuCOrLmPg9XlBSu YbtL4vo0OzKWIlLF Yyw9M00K9Erjm3E5
    Z0ec3Il3co29nQVV ZKV0vTWgAoaXS8uu ZriN2cUXwxoe1W1r ZzdUNDVLGYeWEiOs aVQQWnkrVBX6HCYQ aVeHneeXFSxtP7Tk
    aXrtSGcNTHSbvRsk aaCLZOaQ0B0sQIwZ az2gn5NrmsNEi1C9 b83wyeeVJdxWwaes bGWQIABhfsvFj1GV bQGdlg3HSO5HtDmI
    bSAjOEK7Z92x63Si bhC3Wz2ALnPaQyBr cS2YfXBswQywIdf1 cfUwd0JGVfkiMCrP cpzooNHkb9ThNfyE cupj89gAVNnyIqZe
    d9XdriGxSG7nHnXB dOPNdk33zdbB092Z dPzMjvO0W55356U1 dosq0HFkyPMoWfKJ e5yK3fR7okxi4Onf eQb6c1Bl51At29sm
    edRcXrWyUIw3jPMU ejjgiyLsyhjWArIT f4H9Hs3VEWVXx184 fGV2UAXRdF4mpYPG fHE3KK3CRT8pACqP fhVNuBadTc9H0xqr
    g12jO7pNi2IFqlVJ g3EvByBmu6b5ukGH gIbwNSNDMYPwh9AT gPr5aCmEFbPwY6W0 gQevjdy4aodqLBo5 gUBttbQMYVdQ1QuD
    gdgYwPv4eaamnwZW gybjTgoQZum9eM7s h7K4g2utzhBZiGqq hJICxGzOUTJTk2Lb hMBT1QZxw3fMsbKd hp5MmTZUgViWuLRm
    i1kicLWvaz6IPbaf i4mNUCiHQ1fZnVIp iAKMU4nHwHrM7q5v iE3tzhX4lgFUamZx iJJeFtGtoLksZB8g icULZGqD8peLgYWD
    ilK2jiighPvM8HMO iqmGbEjRMuFWzce1 jBDTrZ1tVTRaaJh6 jkw6dkJxE1teB0xl jxpUthHtV43gnd12 k9bUzR1OKLlre3OC
    kPyIC5zKsKH8oUx8 kh1FfxqE76AgJmPu l0YQycanKW1N4n3V l868HXrfQd10VJHu lGgESBpmz78sfvK3 lYcV8TGvjT4x6UGK
    lmpIA4UbB4tFwwEd mCSjLCKyPgyXWOdX mOyZNBu5m9wa71ii mXnFwXT3VNRFGgLA mfizJabqAfT2zVPh mpSRzFDf3fDHjif1
    nF7EEOUCWV61GEvV nFNgbRZrfK22d5yR nHyph4np2rExlMRD nTPgn2sMYFbckCO8 ntQMainnkoZAsVNZ o39aL2r0Bxu9r4HT
    oIoMN5broaPUA5HY odFdX9wIAMXvhuRN oe5CgOK58uZ7y8Ug oq7O3aADKipOrrLM oq7wVmJpteiItauH oz8V7MltF4ecCZXr
    p0ms9p5cEGMNqDVF pf9GE5HGWeLUNn78 pmNfrLL0drlip5Mr qUgBQmYqgwxAgma0 qdVTrA9ffuROxPo9 qiDiGJLwGkXvzmex
    qk89vMQbCzGOafiD qotNt4DTdUoJ8Vib qsde91VxLOT4SKsW r12hzFV8X3XryBKp r5pcmITn4pPpRONI rAfFxDwFMxrr31h8
    rxTB8wzgFkilGbul s1mjGtaWOMQ0HTZI sUs0L1SnEVtMsEJj si3XRCsZPsxHsUTs sn3WJ8wnoWvzURYl ssNKOISe4mlWVVq0
    t1em3huzgUsdcH2t tNtCAElFixtFIqj3 tS7BvyYpodCyLwNz tSS27KaXqyujDlDZ tmiD3kjR8sLoRgTx trioYC1VxpXJRF6i
    uFRQllMXfAmSBMwY uJqCQkZvw8L04k0F ubxOgjpAdlbalaK2 upBzpn6yGXJMJ7jM uw8J6Ae0hjvwsVAg vFrIzK6zZ5HDHgto
    vP80OiwxcQGiDhzq vVGjJOSp0OVZ4odj vkVz5FzI8GpRg7zg vkkYVEhnYiAKPy94 w3AT8y8y8L4yj7YP w5EG20dimXpCRlgK
    w77QHQQjhDMjeQfM wA4CuuLygfthTpyg wj8BlB4VrbWgtrwt x14Vavtuz16LxB47 xl75AjwPmya0Tgvn y10iLJiEV4rfA3i2
    y5ka6hquh5DSCswi y6sw6He5FXrdFNEA y8yvjGW2Uiy4J0Bh yAru2uaNW2efQNxv yEW3HudIGVNYsRRi ygC25ix0jF3RE9FH
    yk8iHYpLTYaHqyT0 ymu36rJrl7cW5Xy2 z1VqD3zySoMnPIeZ zSbjOSp4DfRMm5PB
  `,
  "revista-tormenta20": `
    0NGZJuBrN64699eQ 1y0uLXC6ZOnR5XEi bAv6LyJc8dJltd9a nKUzmIN5vTHAOBHH sLjFXYfzdDXUmFeV xOLGkZGvFDOBeFX9
  `
};

/** Mapa { endereço antigo: endereço novo }, com e sem ".Item.", porque os links antigos usam as duas formas. */
export function redirecionamentos() {
  const mapa = {};
  for (const [antigo, novo] of Object.entries(PACKS_RENOMEADOS)) {
    mapa[`Compendium.${MODULO}.${antigo}`] = `Compendium.${MODULO}.${novo}`;
  }
  for (const [pack, ids] of Object.entries(DISTINCOES)) {
    for (const id of ids.trim().split(/\s+/)) {
      const novo = `Compendium.${MODULO}.${pack}.Item.${id}`;
      mapa[`Compendium.${MODULO}.distincoes.Item.${id}`] = novo;
      mapa[`Compendium.${MODULO}.distincoes.${id}`] = novo;
    }
  }
  return mapa;
}

globalThis.Hooks?.once("init", () => {
  Object.assign(CONFIG.compendium.uuidRedirects, redirecionamentos());
});
