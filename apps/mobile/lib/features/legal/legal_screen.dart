import 'package:flutter/material.dart';

import '../../core/widgets/premium_scaffold.dart';

const legalCopy = {
  'privacidad': ('Aviso de privacidad', 'Protegemos datos personales, historial de compra y preferencias. Usamos datos solo para operacion, soporte, pagos, envios discretos y recompensas.'),
  'terminos': ('Terminos y condiciones', 'El uso de Hop/Hush Haven esta limitado a personas mayores de 18 anos. Las compras estan sujetas a disponibilidad, validacion de pago y politicas antifraude.'),
  'envios': ('Politica de envios', 'Todos los pedidos se preparan con empaque neutro, remitente generico y tracking sin nombres sensibles.'),
  'devoluciones': ('Politica de devoluciones', 'Por higiene, productos intimos abiertos no son retornables. Se aceptan cambios por defecto de fabrica conforme a la ley aplicable.'),
};

class LegalScreen extends StatelessWidget {
  const LegalScreen({super.key, required this.kind});

  final String kind;

  @override
  Widget build(BuildContext context) {
    final copy = legalCopy[kind] ?? legalCopy['privacidad']!;
    return PremiumScaffold(
      title: copy.$1,
      child: ListView(
        padding: const EdgeInsets.all(18),
        children: [
          Text(copy.$1, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w800)),
          const SizedBox(height: 14),
          Text(copy.$2, style: TextStyle(color: Colors.white.withValues(alpha: .72), height: 1.6)),
        ],
      ),
    );
  }
}
