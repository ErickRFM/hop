import 'package:flutter/material.dart';
import 'package:shimmer/shimmer.dart';

class ProductSkeletonGrid extends StatelessWidget {
  const ProductSkeletonGrid({super.key});

  @override
  Widget build(BuildContext context) {
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      itemCount: 4,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, childAspectRatio: .72, crossAxisSpacing: 12, mainAxisSpacing: 12),
      itemBuilder: (_, __) => Shimmer.fromColors(
        baseColor: Colors.white.withValues(alpha: .06),
        highlightColor: Colors.white.withValues(alpha: .16),
        child: Container(decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(8))),
      ),
    );
  }
}
