/*
Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
*/
import { CdklabsConstructLibrary } from "cdklabs-projen-project-types";
import { Stability } from "projen/lib/cdk";
import { NodePackageManager } from "projen/lib/javascript";

const cdkVersion = "2.279.0";

const project = new CdklabsConstructLibrary({
  name: "@cdklabs/cdk-amazonmq",
  author: "AWS",
  authorAddress: "cdk-amazonmq-maintainers@amazon.com",
  cdkVersion,
  defaultReleaseBranch: "main",
  projenrcTs: true,
  private: false,
  repositoryUrl: "https://github.com/cdklabs/cdk-amazonmq.git",
  prettier: true,
  stability: Stability.EXPERIMENTAL,
  docgen: true,
  devDeps: [
    "cdklabs-projen-project-types",
    "cdk-nag",
    "@aws-sdk/client-ec2",
    "@aws-sdk/client-lambda",
    "@aws-sdk/client-secrets-manager",
    "@aws-sdk/client-ssm",
    "@aws-sdk/util-arn-parser",
    "@types/aws-lambda",
    "esbuild",
    "mqtt",
    "rabbitmq-client",
    "rhea",
  ],
  keywords: ["aws", "Amazon MQ", "ActiveMQ", "RabbitMQ", "AWS CDK"],
  gitignore: [".vscode", "**/.DS_Store"],
  jsiiVersion: "~5.9",
  minNodeVersion: "22.0.0",
  packageManager: NodePackageManager.YARN_CLASSIC,
});

project.bundler.addBundle("src/rabbitmq/custom-resource/handler/index.ts", {
  target: "node22",
  platform: "node",
  externals: ["@aws-sdk/*"],
  tsconfigPath: "test/tsconfig.json",
});

project.eslint?.allowDevDeps(
  "src/rabbitmq/custom-resource/handler/dynamic-references/secret.ts",
);

project.synth();
